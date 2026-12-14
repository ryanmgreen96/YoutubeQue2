const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const backgroundSource = fs.readFileSync(path.join(__dirname, '..', 'background.js'), 'utf8')
const contentScriptSource = fs.readFileSync(path.join(__dirname, '..', 'contentScript.js'), 'utf8')
const start = backgroundSource.indexOf('function upsertSavedLibraryItem')
const end = backgroundSource.indexOf('async function saveLibraryItem', start)
assert.notEqual(start, -1)
assert.notEqual(end, -1)

const context = vm.createContext({})
vm.runInContext(backgroundSource.slice(start, end), context)

test('upsertSavedLibraryItem adds new pages to the front of the Library', () => {
  const existing = [{id:'old', url:'https://example.com/old'}]
  const added = {id:'new', url:'https://example.com/new'}
  const result = context.upsertSavedLibraryItem(existing, added)

  assert.equal(result.alreadySaved, false)
  assert.equal(result.items[0].url, added.url)
  assert.equal(result.items[1].url, existing[0].url)
  assert.equal(existing.length, 1)
})

test('upsertSavedLibraryItem updates duplicates without changing their identity or order', () => {
  const existing = [
    {id:'saved-id', url:'https://example.com/page', title:'Old title'},
    {id:'other', url:'https://example.com/other'}
  ]
  const result = context.upsertSavedLibraryItem(existing, {
    id:'new-id',
    url:'https://example.com/page',
    title:'Updated title'
  })

  assert.equal(result.alreadySaved, true)
  assert.equal(result.items[0].id, 'saved-id')
  assert.equal(result.items[0].title, 'Updated title')
  assert.equal(result.items[1].id, 'other')
})

test('rebuildContextMenus creates page and extension-icon save actions', () => {
  const menus = []
  const context = vm.createContext({
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}}
      },
      storage:{onChanged:{addListener(){}}},
      contextMenus:{
        onClicked:{addListener(){}},
        removeAll(callback){ callback() },
        create(menu){ menus.push(menu) }
      }
    }
  })
  vm.runInContext(backgroundSource, context)

  context.rebuildContextMenus()

  assert.equal(menus.length, 2)
  assert.equal(menus[0].id, 'save-to-library')
  assert.equal(menus[0].title, 'Save to Library')
  assert.deepEqual(Array.from(menus[0].contexts), ['page', 'link', 'video'])
  assert.equal(menus[1].id, 'save-current-tab')
  assert.equal(menus[1].title, 'Save current tab to Library')
  assert.deepEqual(Array.from(menus[1].contexts), ['action'])
})

test('YouTube recommendation metadata reads the channel link from the video card', () => {
  const titleNode = {textContent:'A recommended video title', getAttribute(){ return '' }}
  const channelLink = {
    href:'https://www.youtube.com/@creator/videos?feature=shared',
    textContent:'Creator Channel',
    getAttribute(){ return '' }
  }
  let renderer
  const videoLink = {
    id:'video-title-link',
    href:'https://www.youtube.com/live/recommended123?pp=sidebar',
    textContent:'A recommended video title',
    getAttribute(){ return '' },
    querySelector(){ return null },
    closest(){ return renderer }
  }
  const cardContainer = {
    querySelector(selector){
      return selector === '#video-title' ? titleNode : null
    },
    querySelectorAll(){
      return [videoLink, channelLink]
    }
  }
  renderer = {
    parentElement:cardContainer,
    querySelector(selector){
      return selector === '#video-title' ? titleNode : null
    },
    querySelectorAll(){
      return [videoLink]
    }
  }
  const context = vm.createContext({
    URL:require('node:url').URL,
    location:{origin:'https://www.youtube.com'},
    document:{
      querySelectorAll(){
        return [videoLink, channelLink]
      }
    },
    chrome:{runtime:{onMessage:{addListener(){}}}}
  })
  vm.runInContext(contentScriptSource, context)

  const metadata = context.getYouTubeVideoLinkMetadata('https://www.youtube.com/watch?v=recommended123')

  assert.equal(metadata.title, 'A recommended video title')
  assert.equal(metadata.channelName, 'Creator Channel')
  assert.equal(metadata.channelUrl, 'https://www.youtube.com/@creator')
  assert.equal(context.cleanYouTubeChannelName('Creator Channel • 1.2M views'), 'Creator Channel')
})

test('Ctrl-saving the active tab saves it before closing it', async () => {
  const store = {}
  const closedTabs = []
  const badgeEvents = []
  let onContextMenuClick
  const context = vm.createContext({
    URL:require('node:url').URL,
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}},
        lastError:null
      },
      storage:{
        onChanged:{addListener(){}},
        local:{
          async get(defaults){
            return {...defaults, ...store}
          },
          async set(values){
            Object.assign(store, values)
          }
        }
      },
      contextMenus:{
        onClicked:{addListener(callback){ onContextMenuClick = callback }},
        removeAll(){},
        create(){}
      },
      tabs:{
        async query(options){
          assert.equal(options.active, true)
          assert.equal(options.lastFocusedWindow, true)
          return [{id:12, url:'https://example.com/article', title:'Example article'}]
        },
        async remove(tabId){ closedTabs.push(tabId) }
      },
      action:{
        async setBadgeBackgroundColor(options){ badgeEvents.push(['color', options.color]) },
        async setBadgeText(options){ badgeEvents.push(['badge', options.text]) },
        async setTitle(options){ badgeEvents.push(['title', options.title]) }
      }
    }
  })
  vm.runInContext(backgroundSource, context)

  onContextMenuClick(
    {menuItemId:'save-current-tab', modifiers:['Ctrl']},
    undefined
  )
  await new Promise((resolve)=>setTimeout(resolve, 0))

  assert.equal(store.ytLibraryItems_v1[0].title, 'Example article')
  assert.deepEqual(closedTabs, [12])
  assert.equal(badgeEvents.some(([kind, value])=>kind === 'badge' && value === '✓'), true)
  assert.equal(badgeEvents.some(([kind, value])=>kind === 'title' && value === 'Saved to Library'), true)
})

test('the popup save action saves the active YouTube video and returns its channel group', async () => {
  const store = {}
  const badgeEvents = []
  let onRuntimeMessage
  const context = vm.createContext({
    URL:require('node:url').URL,
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}},
        onMessage:{addListener(callback){ onRuntimeMessage = callback }},
        lastError:null
      },
      storage:{
        onChanged:{addListener(){}},
        local:{
          async get(defaults){
            return {...defaults, ...store}
          },
          async set(values){
            Object.assign(store, values)
          }
        }
      },
      contextMenus:{onClicked:{addListener(){}}, removeAll(){}, create(){}},
      tabs:{
        async query(){
          return [{
            id:11,
            url:'https://www.youtube.com/watch?v=oqPHvnsqAIE',
            title:'Alexander Pope An Essay on Criticism - YouTube'
          }]
        },
        sendMessage(tabId, message, callback){
          callback({
            title:'Alexander Pope An Essay on Criticism',
            channelName:'Dr Octavia Cox',
            channelUrl:'https://www.youtube.com/@DrOctaviaCox'
          })
        }
      },
      action:{
        async setBadgeBackgroundColor(options){ badgeEvents.push(['color', options.color]) },
        async setBadgeText(options){ badgeEvents.push(['badge', options.text]) },
        async setTitle(options){ badgeEvents.push(['title', options.title]) }
      }
    }
  })
  vm.runInContext(backgroundSource, context)

  const response = await new Promise((resolve)=>{
    const keepAlive = onRuntimeMessage(
      {type:'save-current-tab-to-library'},
      {},
      resolve
    )
    assert.equal(keepAlive, true)
  })

  assert.equal(response.saved.kind, 'video')
  assert.equal(response.saved.channelName, 'Dr Octavia Cox')
  assert.equal(response.saved.groupId, 'https://www.youtube.com/@DrOctaviaCox')
  assert.equal(store.ytLibraryVideos_v1[0].videoId, 'oqPHvnsqAIE')
  assert.equal(badgeEvents.some(([kind, value])=>kind === 'title' && value === 'Saved to Dr Octavia Cox'), true)
})

test('grouped videos leave All videos and their source channel, but remain selectable during assignment', async () => {
  const popupSource = fs.readFileSync(path.join(__dirname, '..', 'popup.js'), 'utf8')
  const filterStart = popupSource.indexOf('function matchesVideoFilter')
  const filterEnd = popupSource.indexOf('function matchesLibraryFilter', filterStart)
  const assignStart = popupSource.indexOf('function assignVideoToChannel')
  const assignEnd = popupSource.indexOf('\nasync function removeSavedItem', assignStart)
  assert.notEqual(filterStart, -1)
  assert.notEqual(filterEnd, -1)
  assert.notEqual(assignStart, -1)
  assert.notEqual(assignEnd, -1)
  const context = vm.createContext({
    VIDEO_ITEMS_KEY:'ytLibraryVideos_v1',
    LIBRARY_ITEMS_KEY:'ytLibraryItems_v1',
    activeTab:'videos',
    activeFilterId:'custom:group',
    assignmentGroupId:'custom:group',
    videoChannels:[{id:'custom:group', name:'Favorites', kind:'custom', memberIds:[]}],
    videoItems:[{
      id:'video-1',
      channelId:'https://www.youtube.com/@source',
      sourceChannelId:'https://www.youtube.com/@source',
      channelName:'Source Channel'
    }],
    setStatus(){},
    renderItems(){},
    chrome:{
      storage:{
        local:{
          async set(values){ Object.assign(context.saved, values) }
        }
      }
    },
    saved:{}
  })
  vm.runInContext(
    popupSource.slice(filterStart, filterEnd) + popupSource.slice(assignStart, assignEnd),
    context
  )
  const item = {
    channelId:'https://www.youtube.com/@source',
    sourceChannelId:'https://www.youtube.com/@source',
    channelName:'Source Channel'
  }
  const updated = context.assignVideoToChannel(item, context.videoChannels[0])
  assert.equal(updated.channelId, item.channelId)
  assert.equal(updated.groupId, 'custom:group')
  context.activeFilterId = 'custom:group'
  assert.equal(context.matchesVideoFilter(updated), true)
  context.activeFilterId = 'https://www.youtube.com/@source'
  assert.equal(context.matchesVideoFilter(updated), false)
  context.assignmentGroupId = ''
  context.activeFilterId = 'all'
  assert.equal(context.matchesVideoFilter(updated), false)
  context.assignmentGroupId = 'another:group'
  assert.equal(context.matchesVideoFilter(updated), true)
  context.assignmentGroupId = 'custom:group'
  await context.assignItemToGroup(context.videoItems[0])
  assert.equal(context.saved.ytLibraryVideos_v1[0].groupId, 'custom:group')
})

test('videos with known channels are moved out of All videos when the viewer loads', () => {
  const popupSource = fs.readFileSync(path.join(__dirname, '..', 'popup.js'), 'utf8')
  const start = popupSource.indexOf('function groupVideosByKnownChannel')
  const end = popupSource.indexOf('\nfunction renderData', start)
  assert.notEqual(start, -1)
  assert.notEqual(end, -1)
  const context = vm.createContext({})
  vm.runInContext(popupSource.slice(start, end), context)

  const videos = [
    {id:'known', channelId:'channel-1'},
    {id:'already-grouped', channelId:'channel-1', groupId:'custom:group'},
    {id:'unknown', channelId:'uncategorized'}
  ]
  const grouped = context.groupVideosByKnownChannel(videos, [
    {id:'channel-1', kind:'channel'},
    {id:'custom:group', kind:'custom'}
  ])

  assert.equal(grouped[0].groupId, 'channel-1')
  assert.equal(grouped[1].groupId, 'custom:group')
  assert.equal(grouped[2].groupId, undefined)
})

test('a previously deleted channel is recreated even when an old ignored-channel record exists', async () => {
  const channelUrl = 'https://www.youtube.com/@DrOctaviaCox'
  const store = {
    ytIgnoredVideoChannels_v1:[channelUrl],
    ytLibraryVideos_v1:[{
      id:'saved-before-channel-deletion',
      videoId:'oqPHvnsqAIE',
      url:'https://www.youtube.com/watch?v=oqPHvnsqAIE',
      title:'Earlier title',
      channelId:'uncategorized',
      channelName:'Dr Octavia Cox',
      channelUrl,
      sourceChannelId:channelUrl,
      groupId:''
    }]
  }
  const context = vm.createContext({
    URL:require('node:url').URL,
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}},
        lastError:null
      },
      storage:{
        onChanged:{addListener(){}},
        local:{
          async get(defaults){
            return {...defaults, ...store}
          },
          async set(values){
            Object.assign(store, values)
          }
        }
      },
      contextMenus:{onClicked:{addListener(){}}, removeAll(){}, create(){}}
    }
  })
  vm.runInContext(backgroundSource, context)

  await context.saveYouTubeVideo(
    'https://www.youtube.com/watch?v=oqPHvnsqAIE',
    {
      title:'Alexander Pope An Essay on Criticism',
      channelName:'Dr Octavia Cox',
      channelUrl
    }
  )

  const saved = store.ytLibraryVideos_v1.find((video)=>video.videoId === 'oqPHvnsqAIE')
  assert.equal(saved.channelId, 'https://www.youtube.com/@DrOctaviaCox')
  assert.equal(saved.groupId, saved.channelId)
  assert.equal(saved.id, 'saved-before-channel-deletion')
  assert.equal(store.ytVideoChannels_v1[0].name, 'Dr Octavia Cox')
})

test('deleting a channel group does not persistently ignore that channel', async () => {
  const popupSource = fs.readFileSync(path.join(__dirname, '..', 'popup.js'), 'utf8')
  const start = popupSource.indexOf('async function removeVideoChannel')
  const end = popupSource.indexOf('\nasync function removeLibraryGroup', start)
  assert.notEqual(start, -1)
  assert.notEqual(end, -1)
  const stored = {}
  const context = vm.createContext({
    VIDEO_CHANNELS_KEY:'ytVideoChannels_v1',
    VIDEO_ITEMS_KEY:'ytLibraryVideos_v1',
    activeFilterId:'https://www.youtube.com/@DrOctaviaCox',
    assignmentGroupId:'',
    videoChannels:[{
      id:'https://www.youtube.com/@DrOctaviaCox',
      name:'Dr Octavia Cox',
      kind:'channel'
    }],
    videoItems:[{
      id:'video-1',
      channelId:'https://www.youtube.com/@DrOctaviaCox',
      sourceChannelId:'https://www.youtube.com/@DrOctaviaCox',
      groupId:'https://www.youtube.com/@DrOctaviaCox'
    }],
    setStatus(){},
    async loadLibrary(){},
    chrome:{
      storage:{
        local:{
          async set(values){ Object.assign(stored, values) }
        }
      }
    }
  })
  vm.runInContext(popupSource.slice(start, end), context)

  await context.removeVideoChannel('https://www.youtube.com/@DrOctaviaCox')

  assert.deepEqual(stored.ytVideoChannels_v1, [])
  assert.equal(stored.ytLibraryVideos_v1[0].channelId, 'uncategorized')
  assert.equal(Object.prototype.hasOwnProperty.call(stored, 'ytIgnoredVideoChannels_v1'), false)
})

test('saving a YouTube video keeps the page title and channel metadata', async () => {
  const store = {
    ytLibraryItems_v1:[{
      id:'legacy',
      url:'https://www.youtube.com/watch?v=old123',
      title:'Older video'
    }]
  }
  const listeners = {
    onInstalled:{addListener(){}},
    onStartup:{addListener(){}}
  }
  const context = vm.createContext({
    URL:require('node:url').URL,
    chrome:{
      runtime:{...listeners, lastError:null},
      storage:{
        onChanged:{addListener(){}},
        local:{
          async get(defaults){
            return {...defaults, ...store}
          },
          async set(values){
            Object.assign(store, values)
          }
        }
      },
      contextMenus:{onClicked:{addListener(){}}, removeAll(){}, create(){}},
      tabs:{
        sendMessage(tabId, message, callback){
          callback({
            title:'A useful video title',
            channelName:'Example Channel',
            channelUrl:'https://www.youtube.com/@example'
          })
        }
      }
    }
  })
  vm.runInContext(backgroundSource, context)
  await context.migrateLegacyYouTubeVideos()

  await context.saveCurrentVideo({
    id:7,
    url:'https://www.youtube.com/watch?v=video123',
    title:'A useful video title - YouTube'
  })

  const saved = store.ytLibraryVideos_v1.find((video)=>video.videoId === 'video123')
  assert.equal(saved.title, 'A useful video title')
  assert.equal(saved.channelName, 'Example Channel')
  assert.equal(saved.channelUrl, 'https://www.youtube.com/@example')
  assert.equal(saved.groupId, saved.channelId)
  assert.equal(store.ytLibraryVideos_v1.some((video)=>video.id === 'legacy'), true)
  assert.equal(store.ytLibraryItems_v1.length, 0)
  assert.equal(store.ytVideoChannels_v1[0].name, 'Example Channel')
})

test('saving a video still creates its channel group when only a channel name is available', async () => {
  const legacyChannelId = 'https://www.youtube.com/@urlcreator/videos?feature=shared'
  const store = {
    ytVideoChannels_v1:[{
      id:legacyChannelId,
      url:legacyChannelId,
      name:'YouTube channel',
      kind:'channel'
    }]
  }
  const context = vm.createContext({
    URL:require('node:url').URL,
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}},
        lastError:null
      },
      storage:{
        onChanged:{addListener(){}},
        local:{
          async get(defaults){
            return {...defaults, ...store}
          },
          async set(values){
            Object.assign(store, values)
          }
        }
      },
      contextMenus:{onClicked:{addListener(){}}, removeAll(){}, create(){}}
    }
  })
  vm.runInContext(backgroundSource, context)

  await context.saveYouTubeVideo(
    'https://www.youtube.com/watch?v=nameonly123',
    {title:'Named channel video', channelName:'Creator Without Link'}
  )
  await context.saveYouTubeVideo(
    'https://www.youtube.com/watch?v=urlonly123',
    {title:'URL-only channel video', channelUrl:'https://youtube.com/@urlcreator/videos?feature=shared'}
  )

  const nameOnly = store.ytLibraryVideos_v1.find((video)=>video.videoId === 'nameonly123')
  const urlOnly = store.ytLibraryVideos_v1.find((video)=>video.videoId === 'urlonly123')
  assert.equal(nameOnly.channelId, 'name:creator without link')
  assert.equal(nameOnly.channelName, 'Creator Without Link')
  assert.equal(urlOnly.channelId, legacyChannelId)
  assert.equal(urlOnly.channelName, '@urlcreator')
  assert.equal(store.ytVideoChannels_v1.length, 2)
  assert.equal(store.ytVideoChannels_v1.find((channel)=>channel.id === legacyChannelId).url, 'https://www.youtube.com/@urlcreator')
})

test('saving a YouTube video ignores generic metadata titles', async () => {
  const store = {}
  const context = vm.createContext({
    URL:require('node:url').URL,
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}},
        lastError:null
      },
      storage:{
        onChanged:{addListener(){}},
        local:{
          async get(defaults){
            return {...defaults, ...store}
          },
          async set(values){
            Object.assign(store, values)
          }
        }
      },
      contextMenus:{onClicked:{addListener(){}}, removeAll(){}, create(){}},
      tabs:{
        sendMessage(tabId, message, callback){
          callback({title:'Watch', channelName:'', channelUrl:''})
        }
      }
    }
  })
  vm.runInContext(backgroundSource, context)

  await context.saveCurrentVideo({
    id:8,
    url:'https://www.youtube.com/watch?v=video456',
    title:'The actual video title - YouTube'
  })

  assert.equal(store.ytLibraryVideos_v1[0].title, 'The actual video title')
  assert.equal(context.usableVideoTitle('10:23'), '')
  assert.equal(context.usableVideoTitle('1:02:03'), '')
})

test('saving a video falls back to YouTube oEmbed channel metadata', async () => {
  const store = {}
  const requestedUrls = []
  const context = vm.createContext({
    URL:require('node:url').URL,
    fetch:async(url)=>{
      requestedUrls.push(url)
      return {
        ok:true,
        async json(){
          return {
            title:'oEmbed video title',
            author_name:'oEmbed Creator',
            author_url:'https://www.youtube.com/@oembedcreator'
          }
        }
      }
    },
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}},
        lastError:null
      },
      storage:{
        onChanged:{addListener(){}},
        local:{
          async get(defaults){
            return {...defaults, ...store}
          },
          async set(values){
            Object.assign(store, values)
          }
        }
      },
      contextMenus:{onClicked:{addListener(){}}, removeAll(){}, create(){}},
      tabs:{
        sendMessage(tabId, message, callback){
          callback({title:'Watch', channelName:'', channelUrl:''})
        }
      }
    }
  })
  vm.runInContext(backgroundSource, context)

  await context.saveCurrentVideo({
    id:10,
    url:'https://m.youtube.com/watch?v=missingChannel123',
    title:'Watch - YouTube'
  })

  const saved = store.ytLibraryVideos_v1[0]
  assert.equal(saved.title, 'oEmbed video title')
  assert.equal(saved.channelName, 'oEmbed Creator')
  assert.equal(saved.channelUrl, 'https://www.youtube.com/@oembedcreator')
  assert.equal(saved.groupId, saved.channelId)
  assert.equal(requestedUrls.length, 1)
  assert.match(requestedUrls[0], /youtube\.com\/oembed/)
})

test('saving a YouTube sidebar link adds its title and channel to Video, not Book', async () => {
  const store = {}
  let onContextMenuClick
  const context = vm.createContext({
    URL:require('node:url').URL,
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}},
        lastError:null
      },
      storage:{
        onChanged:{addListener(){}},
        local:{
          async get(defaults){
            return {...defaults, ...store}
          },
          async set(values){
            Object.assign(store, values)
          }
        }
      },
      contextMenus:{
        onClicked:{addListener(callback){ onContextMenuClick = callback }},
        removeAll(){},
        create(){}
      },
      tabs:{
        sendMessage(tabId, message, callback){
          assert.equal(message.type, 'get-youtube-video-link-metadata')
          callback({
            title:'A titled sidebar video',
            channelName:'Sidebar Channel',
            channelUrl:'https://www.youtube.com/@sidebar'
          })
        }
      },
      action:{
        async setBadgeBackgroundColor(){},
        async setBadgeText(){},
        async setTitle(){}
      }
    }
  })
  vm.runInContext(backgroundSource, context)

  onContextMenuClick(
    {menuItemId:'save-to-library', linkUrl:'https://www.youtube.com/live/sidebar123'},
    {id:9, url:'https://www.youtube.com/watch?v=current456', title:'Current video'}
  )
  await new Promise((resolve)=>setTimeout(resolve, 0))

  assert.equal(store.ytLibraryVideos_v1[0].videoId, 'sidebar123')
  assert.equal(store.ytLibraryVideos_v1[0].title, 'A titled sidebar video')
  assert.equal(store.ytLibraryVideos_v1[0].channelName, 'Sidebar Channel')
  assert.equal(store.ytLibraryVideos_v1[0].groupId, 'https://www.youtube.com/@sidebar')
  assert.equal(store.ytLibraryItems_v1, undefined)
})

test('Archive.org PDF subdomains are treated as Archive pages and saved to Book', async () => {
  const store = {}
  const context = vm.createContext({
    URL:require('node:url').URL,
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}},
        lastError:null
      },
      storage:{
        onChanged:{addListener(){}},
        local:{
          async get(defaults){
            return {...defaults, ...store}
          },
          async set(values){
            Object.assign(store, values)
          }
        }
      },
      contextMenus:{onClicked:{addListener(){}}, removeAll(){}, create(){}}
    }
  })
  vm.runInContext(backgroundSource, context)
  const pdfUrl = 'https://dn760008.eu.archive.org/0/items/adventuresofafri00cano/adventuresofafri00cano.pdf'

  assert.equal(context.isArchivePage({url:pdfUrl}), true)
  await context.saveLibraryItem(pdfUrl, 'Adventures of an African slaver')
  await context.saveLibraryItem('file:///C:/Documents/manual.pdf', 'Local manual')

  assert.equal(store.ytLibraryItems_v1[0].url, 'file:///C:/Documents/manual.pdf')
  assert.equal(store.ytLibraryItems_v1[0].kind, 'pdf')
  assert.equal(store.ytLibraryItems_v1[1].url, pdfUrl)
  assert.equal(store.ytLibraryItems_v1[1].title, 'Adventures of an African slaver')
  assert.equal(store.ytLibraryItems_v1[1].kind, 'pdf')
  assert.equal(store.ytLibraryVideos_v1, undefined)
  await assert.rejects(
    context.saveLibraryItem('file:///C:/Documents/notes.txt', 'Notes'),
    /Only HTTP/
  )
})
