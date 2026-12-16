const test = require('node:test')
const assert = require('node:assert/strict')
const crypto = require('node:crypto')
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

test('Prime Video URLs are saved as videos with a stable provider identity', async () => {
  const store = {}
  const primeContext = vm.createContext({
    URL:require('node:url').URL,
    chrome:{
      runtime:{onInstalled:{addListener(){}},onStartup:{addListener(){}}},
      storage:{
        local:{
          async get(defaults){ return {...defaults, ...store} },
          async set(values){ Object.assign(store, values) }
        }
      },
      contextMenus:{onClicked:{addListener(){}},removeAll(){},create(){}}
    }
  })
  vm.runInContext(backgroundSource, primeContext)

  const saved = await primeContext.savePrimeVideo(
    'https://www.primevideo.com/region/na/detail/0RZDRRR46MYHPSQE8MNH0HQKZ8',
    'Prime Video: The Hobbit: An Unexpected Journey'
  )

  assert.equal(saved.channelId, 'provider:prime-video')
  assert.equal(saved.channelName, 'Prime Video')
  assert.equal(saved.title, 'The Hobbit: An Unexpected Journey')
  assert.equal(store.ytLibraryVideos_v1[0].url, 'https://www.primevideo.com/region/na/detail/0RZDRRR46MYHPSQE8MNH0HQKZ8')
  assert.equal(store.ytLibraryItems_v1, undefined)
})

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

test('Quick Save toolbar icon sends save requests to the Library extension', () => {
  const quickSaveDirectory = path.join(__dirname, '..', '..', 'quick-save-extension')
  const quickSaveSource = fs.readFileSync(path.join(quickSaveDirectory, 'background.js'), 'utf8')
  const quickSaveManifest = JSON.parse(fs.readFileSync(path.join(quickSaveDirectory, 'manifest.json'), 'utf8'))
  const libraryManifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'manifest.json'), 'utf8'))
  const publicKey = Buffer.from(quickSaveManifest.key, 'base64')
  assert.equal(quickSaveManifest.key, publicKey.toString('base64'))
  const parsedPublicKey = crypto.createPublicKey({key:publicKey, format:'der', type:'spki'})
  assert.equal(parsedPublicKey.asymmetricKeyType, 'rsa')
  assert.equal(parsedPublicKey.asymmetricKeyDetails.modulusLength, 2048)
  const digest = crypto.createHash('sha256').update(publicKey).digest().subarray(0, 16)
  const quickSaveId = Array.from(digest)
    .map((byte)=>byte.toString(16).padStart(2, '0'))
    .join('')
    .split('')
    .map((hex)=>String.fromCharCode(97 + parseInt(hex, 16)))
    .join('')
  const sentMessages = []
  const badgeEvents = []
  let onActionClick
  const context = vm.createContext({
    chrome:{
      action:{
        onClicked:{addListener(callback){ onActionClick = callback }},
        setBadgeBackgroundColor(options){ badgeEvents.push(['color', options.color]) },
        setBadgeText(options){ badgeEvents.push(['badge', options.text]) },
        setTitle(options){ badgeEvents.push(['title', options.title]) }
      },
      management:{
        getAll(callback){
          callback([{id:'library-extension-id', name:'Library', type:'extension', enabled:true}])
        }
      },
      runtime:{
        lastError:null,
        sendMessage(extensionId, message, callback){
          sentMessages.push({extensionId, message})
          callback({saved:{kind:'video', channelName:'Creator'}})
        }
      }
    }
  })
  vm.runInContext(quickSaveSource, context)

  onActionClick({id:3, url:'https://example.com'})

  assert.equal(quickSaveManifest.permissions.includes('management'), true)
  assert.equal(libraryManifest.externally_connectable.ids.includes(quickSaveId), true)
  assert.equal(sentMessages.length, 1)
  assert.equal(sentMessages[0].extensionId, 'library-extension-id')
  assert.equal(sentMessages[0].message.type, 'quick-save-current-tab')
  assert.equal(badgeEvents.some(([kind, value])=>kind === 'badge' && value === '✓'), true)
  assert.equal(badgeEvents.some(([kind, value])=>kind === 'title' && value === 'Saved to Creator'), true)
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

test('YouTube compact sidebar metadata reads the video title from its lockup link', () => {
  const titleNode = {
    textContent:'A compact sidebar video title',
    getAttribute(name){ return name === 'title' ? 'A compact sidebar video title' : '' }
  }
  const channelLink = {
    href:'https://www.youtube.com/@compactcreator/videos',
    textContent:'Compact Creator',
    getAttribute(){ return '' }
  }
  let renderer
  const videoLink = {
    href:'https://www.youtube.com/watch?v=compact123',
    textContent:'',
    getAttribute(){ return '' },
    querySelector(){ return null },
    closest(){ return renderer }
  }
  renderer = {
    querySelector(selector){
      return selector === 'a.yt-lockup-metadata-view-model__title-link' ? titleNode : null
    },
    querySelectorAll(){
      return [videoLink, channelLink]
    }
  }
  const context = vm.createContext({
    URL:require('node:url').URL,
    location:{origin:'https://www.youtube.com'},
    document:{querySelectorAll(){ return [videoLink, channelLink] }},
    chrome:{runtime:{onMessage:{addListener(){}}}}
  })
  vm.runInContext(contentScriptSource, context)

  const metadata = context.getYouTubeVideoLinkMetadata('https://www.youtube.com/watch?v=compact123')

  assert.equal(metadata.title, 'A compact sidebar video title')
  assert.equal(metadata.channelName, 'Compact Creator')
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

test('the popup save action saves the active video without creating a channel group', async () => {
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
  assert.equal(response.saved.groupId, '')
  assert.equal(store.ytLibraryVideos_v1[0].videoId, 'oqPHvnsqAIE')
  assert.equal(store.ytVideoChannels_v1.length, 0)
  assert.equal(badgeEvents.some(([kind, value])=>kind === 'title' && value === 'Saved to Dr Octavia Cox'), true)
})

test('the Quick Save companion saves the active tab into the Library', async () => {
  const store = {}
  let onExternalMessage
  const context = vm.createContext({
    URL:require('node:url').URL,
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}},
        onMessageExternal:{addListener(callback){ onExternalMessage = callback }},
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
          return [{id:15, url:'https://example.com/quick-save', title:'Quick-saved page'}]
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

  assert.equal(onExternalMessage(
    {type:'quick-save-current-tab'},
    {id:'not-the-quick-save-extension'},
    ()=>{}
  ), undefined)
  assert.equal(store.ytLibraryItems_v1, undefined)

  const response = await new Promise((resolve)=>{
    const keepAlive = onExternalMessage(
      {type:'quick-save-current-tab'},
      {id:'hjnckbkecjcjepgnjikoogaceofgcioh'},
      resolve
    )
    assert.equal(keepAlive, true)
  })

  assert.equal(response.saved.kind, 'book')
  assert.equal(store.ytLibraryItems_v1[0].url, 'https://example.com/quick-save')
  assert.equal(store.ytLibraryItems_v1[0].title, 'Quick-saved page')
})

test('Quick Save clears the error badge and exposes the cause in its tooltip', () => {
  const badgeEvents = []
  let onActionClick
  let clearTimeoutCallback
  const context = vm.createContext({
    console:{error(){}},
    setTimeout(callback, delay){
      assert.equal(delay, 5000)
      clearTimeoutCallback = callback
      return 1
    },
    clearTimeout(){},
    chrome:{
      action:{
        onClicked:{addListener(callback){ onActionClick = callback }},
        setBadgeBackgroundColor(options){ badgeEvents.push(['color', options.color]) },
        setBadgeText(options){ badgeEvents.push(['badge', options.text]) },
        setTitle(options){ badgeEvents.push(['title', options.title]) }
      },
      management:{getAll(callback){ callback([]) }},
      runtime:{lastError:null}
    }
  })
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, '..', '..', 'quick-save-extension', 'background.js'), 'utf8'),
    context
  )

  onActionClick()

  assert.equal(badgeEvents.some(([kind, value])=>kind === 'badge' && value === '!'), true)
  assert.equal(badgeEvents.some(([kind, value])=>kind === 'title' && value.includes('Enable the Library extension')), true)
  clearTimeoutCallback()
  assert.equal(badgeEvents.some(([kind, value])=>kind === 'badge' && value === ''), true)
  assert.equal(badgeEvents.some(([kind, value])=>kind === 'title' && value === 'Save current tab to Library'), true)
})

test('adding a video to a group associates its channel with that group', async () => {
  const popupSource = fs.readFileSync(path.join(__dirname, '..', 'popup.js'), 'utf8')
  const filterStart = popupSource.indexOf('function matchesVideoFilter')
  const filterEnd = popupSource.indexOf('function matchesLibraryFilter', filterStart)
  const channelHelpersStart = popupSource.indexOf('function normalizeVideoChannelId')
  const channelHelpersEnd = popupSource.indexOf('function normalizeVideoGroups', channelHelpersStart)
  const assignStart = popupSource.indexOf('function assignVideoToGroup')
  const assignEnd = popupSource.indexOf('\nasync function removeSavedItem', assignStart)
  assert.notEqual(filterStart, -1)
  assert.notEqual(filterEnd, -1)
  assert.notEqual(channelHelpersStart, -1)
  assert.notEqual(channelHelpersEnd, -1)
  assert.notEqual(assignStart, -1)
  assert.notEqual(assignEnd, -1)
  const context = vm.createContext({
    VIDEO_ITEMS_KEY:'ytLibraryVideos_v1',
    LIBRARY_ITEMS_KEY:'ytLibraryItems_v1',
    VIDEO_CHANNELS_KEY:'ytVideoChannels_v1',
    activeTab:'videos',
    activeFilterId:'all',
    assignmentGroupId:'custom:delta',
    videoChannels:[
      {id:'custom:delta', name:'Delta', kind:'custom', memberIds:[]},
      {id:'custom:epsilon', name:'Epsilon', kind:'custom', memberIds:['https://www.youtube.com/@source']}
    ],
    videoItems:[
      {
        id:'video-1',
        channelId:'https://www.youtube.com/@source',
        sourceChannelId:'https://www.youtube.com/@source',
        channelName:'Source Channel'
      },
      {
        id:'video-2',
        channelId:'https://www.youtube.com/@other',
        sourceChannelId:'https://www.youtube.com/@other',
        channelName:'Other Channel'
      }
    ],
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
    popupSource.slice(filterStart, filterEnd)
      + popupSource.slice(channelHelpersStart, channelHelpersEnd)
      + popupSource.slice(assignStart, assignEnd),
    context
  )
  const item = {
    id:'video-1',
    channelId:'https://www.youtube.com/@source',
    sourceChannelId:'https://www.youtube.com/@source',
    channelName:'Source Channel'
  }
  await context.assignItemToGroup(item)
  assert.equal(context.saved.ytLibraryVideos_v1[0].groupId, 'custom:delta')
  assert.equal(context.matchesVideoFilter(context.videoItems[0]), false)
  context.activeFilterId = 'custom:delta'
  assert.equal(context.matchesVideoFilter(context.videoItems[0]), true)
  assert.deepEqual(Array.from(context.saved.ytVideoChannels_v1[0].memberIds), ['https://www.youtube.com/@source'])
  assert.deepEqual(Array.from(context.saved.ytVideoChannels_v1[1].memberIds), [])
})

test('grouped videos sort recent publications by publish time and older ones by save time', () => {
  const popupSource = fs.readFileSync(path.join(__dirname, '..', 'popup.js'), 'utf8')
  const start = popupSource.indexOf('function sortGroupedVideos')
  const end = popupSource.indexOf('\nasync function fetchVideoPublishedAt', start)
  assert.notEqual(start, -1)
  assert.notEqual(end, -1)
  const context = vm.createContext({})
  vm.runInContext(popupSource.slice(start, end), context)
  const now = Date.now()
  const item = (id, publishedDaysAgo, savedDaysAgo)=>({
    id,
    publishedAt:new Date(now - publishedDaysAgo * 86400000).toISOString(),
    created:new Date(now - savedDaysAgo * 86400000).toISOString()
  })
  const sorted = context.sortGroupedVideos([
    item('recent-older', 8, 1),
    item('recent-newer', 3, 5),
    item('old-saved-recently', 90, 1),
    item('old-saved-earlier', 100, 10)
  ])

  assert.deepEqual(Array.from(sorted, (video)=>video.id), [
    'old-saved-recently',
    'recent-newer',
    'recent-older',
    'old-saved-earlier'
  ])
})

test('legacy groups are removed while manually-associated channels are regrouped', () => {
  const popupSource = fs.readFileSync(path.join(__dirname, '..', 'popup.js'), 'utf8')
  const start = popupSource.indexOf('function normalizeVideoGroups')
  const end = popupSource.indexOf('\nfunction renderData', start)
  const channelHelpersStart = popupSource.indexOf('function normalizeVideoChannelId')
  const channelHelpersEnd = popupSource.indexOf('function normalizeVideoGroups', channelHelpersStart)
  assert.notEqual(start, -1)
  assert.notEqual(end, -1)
  assert.notEqual(channelHelpersStart, -1)
  assert.notEqual(channelHelpersEnd, -1)
  const context = vm.createContext({URL:require('node:url').URL})
  vm.runInContext(
    popupSource.slice(channelHelpersStart, channelHelpersEnd) + popupSource.slice(start, end),
    context
  )

  const videos = [
    {id:'legacy', channelId:'channel-1', groupId:'channel-1'},
    {id:'kept', channelId:'channel-2', groupId:'custom:group'},
    {
      id:'associated',
      channelId:'https://www.youtube.com/@creator/videos',
      groupId:''
    },
    {id:'unknown', channelId:'uncategorized'}
  ]
  const normalized = context.normalizeVideoGroups(videos, [
    {id:'channel-1', kind:'channel'},
    {
      id:'custom:group',
      kind:'custom',
      memberIds:['channel-2', 'https://www.youtube.com/@creator']
    }
  ])

  assert.equal(normalized.groups.length, 1)
  assert.equal(normalized.groups[0].id, 'custom:group')
  assert.equal(normalized.items[0].groupId, '')
  assert.equal(normalized.items[1].groupId, 'custom:group')
  assert.equal(normalized.items[2].groupId, 'custom:group')
  assert.equal(normalized.items[3].groupId, '')
})

test('a saved video with channel metadata does not create an automatic group', async () => {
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
  assert.equal(saved.groupId, '')
  assert.equal(saved.id, 'saved-before-channel-deletion')
  assert.equal(store.ytVideoChannels_v1.length, 0)
})

test('deleting a video group unassigns its videos and channel mapping', async () => {
  const popupSource = fs.readFileSync(path.join(__dirname, '..', 'popup.js'), 'utf8')
  const start = popupSource.indexOf('async function removeVideoChannel')
  const end = popupSource.indexOf('\nasync function removeLibraryGroup', start)
  assert.notEqual(start, -1)
  assert.notEqual(end, -1)
  const stored = {}
  const context = vm.createContext({
    VIDEO_CHANNELS_KEY:'ytVideoChannels_v1',
    VIDEO_ITEMS_KEY:'ytLibraryVideos_v1',
    activeFilterId:'custom:delta',
    assignmentGroupId:'',
    videoChannels:[{
      id:'custom:delta',
      name:'Delta',
      kind:'custom',
      memberIds:['https://www.youtube.com/@DrOctaviaCox']
    }],
    videoItems:[{
      id:'video-1',
      channelId:'https://www.youtube.com/@DrOctaviaCox',
      sourceChannelId:'https://www.youtube.com/@DrOctaviaCox',
      groupId:'custom:delta'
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

  await context.removeVideoChannel('custom:delta')

  assert.deepEqual(stored.ytVideoChannels_v1, [])
  assert.equal(stored.ytLibraryVideos_v1[0].channelId, 'https://www.youtube.com/@DrOctaviaCox')
  assert.equal(stored.ytLibraryVideos_v1[0].groupId, '')
  assert.equal(Object.prototype.hasOwnProperty.call(stored, 'ytIgnoredVideoChannels_v1'), false)
})

test('saving a YouTube video keeps channel metadata without creating a group', async () => {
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
  assert.equal(saved.groupId, '')
  assert.equal(store.ytLibraryVideos_v1.some((video)=>video.id === 'legacy'), true)
  assert.equal(store.ytLibraryItems_v1.length, 0)
  assert.equal(store.ytVideoChannels_v1.length, 0)
})

test('future videos join a manually assigned channel group', async () => {
  const store = {
    ytVideoChannels_v1:[{
      id:'custom:delta',
      name:'Delta',
      kind:'custom',
      memberIds:[
        'https://www.youtube.com/@creator/videos?feature=shared',
        'https://www.youtube.com/@another'
      ]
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
    'https://www.youtube.com/watch?v=future123',
    {
      title:'Future channel video',
      channelName:'Creator',
      channelUrl:'https://www.youtube.com/@creator'
    }
  )
  await context.saveYouTubeVideo(
    'https://www.youtube.com/watch?v=future456',
    {
      title:'Another future channel video',
      channelName:'Another Creator',
      channelUrl:'https://www.youtube.com/@another'
    }
  )

  assert.equal(store.ytLibraryVideos_v1.find((video)=>video.videoId === 'future123').groupId, 'custom:delta')
  assert.equal(store.ytLibraryVideos_v1.find((video)=>video.videoId === 'future456').groupId, 'custom:delta')
  assert.deepEqual(store.ytVideoChannels_v1, [{
    id:'custom:delta',
    name:'Delta',
    kind:'custom',
    memberIds:[
      'https://www.youtube.com/@creator/videos?feature=shared',
      'https://www.youtube.com/@another'
    ]
  }])
})

test('saving videos does not create groups from channel names or URLs', async () => {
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
  assert.equal(nameOnly.groupId, '')
  assert.equal(urlOnly.channelId, 'https://www.youtube.com/@urlcreator')
  assert.equal(urlOnly.channelName, '@urlcreator')
  assert.equal(urlOnly.groupId, '')
  assert.deepEqual(store.ytVideoChannels_v1, [])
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
      if(url.includes('/watch?v=')){
        return {
          ok:true,
          async text(){
            return '<script>ytInitialPlayerResponse={"microformat":{"playerMicroformatRenderer":{"publishDate":"2026-12-01T10:00:00+00:00"}}}</script>'
          }
        }
      }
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
  assert.equal(saved.groupId, '')
  assert.equal(saved.publishedAt, '2026-12-01T10:00:00.000Z')
  assert.equal(requestedUrls.length, 2)
  assert.match(requestedUrls[0], /youtube\.com\/watch\?v=/)
  assert.match(requestedUrls[1], /youtube\.com\/oembed/)
})

test('saving a video with page metadata still fetches its publication time', async () => {
  const requestedUrls = []
  const context = vm.createContext({
    URL:require('node:url').URL,
    fetch:async(url)=>{
      requestedUrls.push(url)
      return {
        ok:true,
        async text(){
          return '<script>ytInitialPlayerResponse={"microformat":{"playerMicroformatRenderer":{"publishDate":"2026-12-01T10:00:00+00:00"}}}</script>'
        }
      }
    },
    chrome:{
      runtime:{
        onInstalled:{addListener(){}},
        onStartup:{addListener(){}},
        onMessage:{addListener(){}},
        onMessageExternal:{addListener(){}},
        lastError:null
      },
      contextMenus:{onClicked:{addListener(){}},removeAll(){},create(){}}
    }
  })
  vm.runInContext(backgroundSource, context)

  const metadata = await context.enrichVideoMetadata(
    'https://www.youtube.com/watch?v=recent123',
    {
      title:'Recent video',
      channelName:'Creator',
      channelUrl:'https://www.youtube.com/@creator'
    }
  )

  assert.equal(metadata.publishedAt, '2026-12-01T10:00:00.000Z')
  assert.equal(requestedUrls.length, 1)
  assert.match(requestedUrls[0], /youtube\.com\/watch\?v=/)
})

test('saving a YouTube sidebar link prefers the canonical video title and channel', async () => {
  const store = {}
  let onContextMenuClick
  const context = vm.createContext({
    URL:require('node:url').URL,
    fetch:async()=>{
      return {
        ok:true,
        async json(){
          return {
            title:'A reliable recommendation title',
            author_name:'Sidebar Channel',
            author_url:'https://www.youtube.com/@sidebar'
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
  assert.equal(store.ytLibraryVideos_v1[0].title, 'A reliable recommendation title')
  assert.equal(store.ytLibraryVideos_v1[0].channelName, 'Sidebar Channel')
  assert.equal(store.ytLibraryVideos_v1[0].groupId, '')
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
