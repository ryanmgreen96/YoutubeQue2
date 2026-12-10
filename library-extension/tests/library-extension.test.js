const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const backgroundSource = fs.readFileSync(path.join(__dirname, '..', 'background.js'), 'utf8')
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
  assert.equal(store.ytLibraryVideos_v1.some((video)=>video.id === 'legacy'), true)
  assert.equal(store.ytLibraryItems_v1.length, 0)
  assert.equal(store.ytVideoChannels_v1[0].name, 'Example Channel')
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
})

test('Archive.org PDF subdomains are treated as Archive pages and saved as Library links', async () => {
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

  assert.equal(store.ytLibraryItems_v1[0].url, pdfUrl)
  assert.equal(store.ytLibraryItems_v1[0].title, 'Adventures of an African slaver')
  assert.equal(store.ytLibraryVideos_v1, undefined)
})
