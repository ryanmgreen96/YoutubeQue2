const LIBRARY_ITEMS_KEY = 'ytLibraryItems_v1'
const LIBRARY_GROUPS_KEY = 'ytLibraryGroups_v1'
const VIDEO_ITEMS_KEY = 'ytLibraryVideos_v1'
const VIDEO_CHANNELS_KEY = 'ytVideoChannels_v1'
const IGNORED_CHANNELS_KEY = 'ytIgnoredVideoChannels_v1'
const DEFAULTS = {
  [LIBRARY_ITEMS_KEY]:[],
  [LIBRARY_GROUPS_KEY]:[],
  [VIDEO_ITEMS_KEY]:[],
  [VIDEO_CHANNELS_KEY]:[],
  [IGNORED_CHANNELS_KEY]:[]
}

const videosTab = document.getElementById('videos-tab')
const libraryTab = document.getElementById('library-tab')
const searchInput = document.getElementById('search')
const searchKind = document.getElementById('search-kind')
const filterList = document.getElementById('filter-list')
const libraryList = document.getElementById('library-list')
const statusElement = document.getElementById('status')
const createForm = document.getElementById('create-form')
const createLabel = document.getElementById('create-label')
const createInput = document.getElementById('group-name')
const createButton = document.getElementById('create-button')
const groupEditor = document.getElementById('group-editor')
const editorTitle = document.getElementById('editor-title')
const editorChannels = document.getElementById('editor-channels')

let activeTab = 'videos'
let activeFilterId = 'all'
let libraryItems = []
let libraryGroups = []
let videoItems = []
let videoChannels = []
let ignoredChannelIds = []
let editingGroupId = ''
let holdTriggered = false

function setStatus(message, isError=false){
  statusElement.textContent = message
  statusElement.classList.toggle('error', isError)
}

function uid(){
  return Date.now().toString(36)+Math.random().toString(36).slice(2,8)
}

function getDomain(url){
  try{
    return new URL(url).hostname.replace(/^www\./, '')
  }catch(e){
    return url || ''
  }
}

function setTab(tab){
  activeTab = tab
  activeFilterId = 'all'
  videosTab.classList.toggle('active', tab === 'videos')
  libraryTab.classList.toggle('active', tab === 'library')
  videosTab.setAttribute('aria-selected', String(tab === 'videos'))
  libraryTab.setAttribute('aria-selected', String(tab === 'library'))
  searchKind.textContent = tab === 'videos' ? 'videos' : 'items'
  searchInput.placeholder = tab === 'videos' ? 'Search saved videos' : 'Search saved items'
  createLabel.textContent = tab === 'videos' ? 'New custom channel' : 'New group'
  createInput.placeholder = tab === 'videos' ? 'Custom channel name' : 'Group name'
  createButton.textContent = tab === 'videos' ? 'Create channel' : 'Create group'
  groupEditor.hidden = true
  render()
}

function render(){
  renderFilters()
  renderItems()
}

function renderFilters(){
  filterList.replaceChildren()
  const filters = activeTab === 'videos'
    ? [
      {id:'all', name:'All videos'},
      {id:'uncategorized', name:'Uncategorized'},
      ...videoChannels.filter((channel)=>channel && typeof channel.id === 'string')
    ]
    : [
      {id:'all', name:'All items'},
      {id:'ungrouped', name:'Ungrouped'},
      ...libraryGroups.filter((group)=>group && typeof group.id === 'string')
    ]
  if(!filters.some((filter)=>filter.id === activeFilterId)){
    activeFilterId = 'all'
  }

  filters.forEach((filter)=>{
    const row = document.createElement('button')
    row.type = 'button'
    row.className = 'filter-button'
    row.classList.toggle('selected', activeFilterId === filter.id)
    row.textContent = filter.name || 'Unnamed'
    row.title = filter.id === 'all' ? filter.name : `${filter.name} — right-click to remove`
    row.addEventListener('click', ()=>{
      if(holdTriggered){
        holdTriggered = false
        return
      }
      activeFilterId = filter.id
      render()
    })
    if(filter.id !== 'all' && filter.id !== 'uncategorized' && filter.id !== 'ungrouped'){
      row.addEventListener('contextmenu', (event)=>{
        event.preventDefault()
        if(activeTab === 'videos'){
          removeVideoChannel(filter.id).catch(showError)
        }else{
          removeLibraryGroup(filter.id).catch(showError)
        }
      })
    }
    if(activeTab === 'videos' && filter.kind === 'custom'){
      addLongPressEditor(row, filter.id)
    }
    filterList.appendChild(row)
  })
}

function addLongPressEditor(element, groupId){
  let timer = 0
  element.addEventListener('pointerdown', ()=>{
    holdTriggered = false
    timer = window.setTimeout(()=>{
      holdTriggered = true
      showGroupEditor(groupId)
      window.setTimeout(()=>{ holdTriggered = false }, 1000)
    }, 650)
  })
  ;['pointerup','pointerleave','pointercancel'].forEach((eventName)=>{
    element.addEventListener(eventName, ()=>window.clearTimeout(timer))
  })
}

function renderItems(){
  const items = activeTab === 'videos' ? videoItems : libraryItems
  const query = searchInput.value.trim().toLowerCase()
  const filtered = items.filter((item)=>{
    const matchesFilter = activeTab === 'videos'
      ? matchesVideoFilter(item)
      : matchesLibraryFilter(item)
    if(!matchesFilter) return false
    const metadata = activeTab === 'videos'
      ? `${item.title || ''} ${item.url || ''} ${item.channelName || ''}`
      : `${item.title || ''} ${item.url || ''}`
    return !query || metadata.toLowerCase().includes(query)
  })

  libraryList.replaceChildren()
  if(!filtered.length){
    const empty = document.createElement('p')
    empty.className = 'empty-state'
    empty.textContent = items.length
      ? 'No matching saved items.'
      : activeTab === 'videos'
        ? 'No videos saved yet. Right-click a YouTube video and choose “Save video to Library”.'
        : 'No items saved yet. Right-click a page, link, or PDF and choose “Save to Book”.'
    libraryList.appendChild(empty)
    return
  }

  filtered.forEach((item)=>{
    const row = document.createElement('div')
    row.className = 'library-row'
    const link = document.createElement('a')
    link.className = 'library-item'
    link.href = item.url
    link.target = '_blank'
    link.rel = 'noopener noreferrer'
    link.title = item.url

    const title = document.createElement('span')
    title.className = 'item-title'
    title.textContent = item.title || getDomain(item.url)
    const detail = document.createElement('span')
    detail.className = 'item-domain'
    detail.textContent = activeTab === 'videos'
      ? (item.channelName || 'Uncategorized channel')
      : item.kind === 'pdf'
        ? `PDF · ${item.url.startsWith('file:') ? 'Local file' : getDomain(item.url)}`
        : getDomain(item.url)
    link.append(title, detail)

    const removeButton = document.createElement('button')
    removeButton.className = 'remove-item'
    removeButton.type = 'button'
    removeButton.textContent = '×'
    removeButton.title = activeTab === 'videos' ? 'Remove video' : 'Remove item'
    removeButton.setAttribute('aria-label', `Remove ${item.title || item.url}`)
    removeButton.addEventListener('click', ()=>removeSavedItem(item.id, activeTab === 'videos'))
    row.append(link, removeButton)
    libraryList.appendChild(row)
  })
}

function matchesVideoFilter(item){
  if(activeFilterId === 'all') return true
  if(activeFilterId === 'uncategorized') return !item.channelId || item.channelId === 'uncategorized'
  const channel = videoChannels.find((candidate)=>candidate && candidate.id === activeFilterId)
  if(!channel) return false
  return matchesVideoChannel(channel, item, new Set())
}

function matchesVideoChannel(channel, item, visited){
  if(visited.has(channel.id)) return false
  if(channel.kind !== 'custom'){
    return item.channelId === channel.id || item.sourceChannelId === channel.id
  }
  const nextVisited = new Set(visited)
  nextVisited.add(channel.id)
  const memberIds = Array.isArray(channel.memberIds) ? channel.memberIds : []
  return item.channelId === channel.id || memberIds.some((memberId)=>{
    const member = videoChannels.find((candidate)=>candidate && candidate.id === memberId)
    return member
      ? matchesVideoChannel(member, item, nextVisited)
      : item.channelId === memberId || item.sourceChannelId === memberId
  })
}

function matchesLibraryFilter(item){
  if(activeFilterId === 'all') return true
  if(activeFilterId === 'ungrouped') return !item.groupId
  return item.groupId === activeFilterId
}

function renderData(result){
  libraryItems = Array.isArray(result[LIBRARY_ITEMS_KEY]) ? result[LIBRARY_ITEMS_KEY].filter((item)=>item && typeof item.url === 'string') : []
  libraryGroups = Array.isArray(result[LIBRARY_GROUPS_KEY]) ? result[LIBRARY_GROUPS_KEY] : []
  videoItems = Array.isArray(result[VIDEO_ITEMS_KEY]) ? result[VIDEO_ITEMS_KEY].filter((item)=>item && typeof item.url === 'string') : []
  videoChannels = Array.isArray(result[VIDEO_CHANNELS_KEY]) ? result[VIDEO_CHANNELS_KEY] : []
  ignoredChannelIds = Array.isArray(result[IGNORED_CHANNELS_KEY]) ? result[IGNORED_CHANNELS_KEY] : []
  render()
}

async function loadLibrary(){
  renderData(await chrome.storage.local.get(DEFAULTS))
}

async function createFilter(){
  const name = createInput.value.trim()
  if(!name){
    setStatus('Enter a name first.', true)
    createInput.focus()
    return
  }
  if(activeTab === 'videos'){
    const group = {id:`custom:${uid()}`, name, kind:'custom', memberIds:[]}
    await chrome.storage.local.set({[VIDEO_CHANNELS_KEY]:[...videoChannels, group]})
    activeFilterId = group.id
    setStatus(`Created custom channel “${name}”. Hold it to collect channels.`)
  }else{
    const group = {id:uid(), name}
    await chrome.storage.local.set({[LIBRARY_GROUPS_KEY]:[...libraryGroups, group]})
    activeFilterId = group.id
    setStatus(`Created Book group “${name}”.`)
  }
  createInput.value = ''
  await loadLibrary()
}

function showGroupEditor(groupId){
  const group = videoChannels.find((channel)=>channel && channel.id === groupId && channel.kind === 'custom')
  if(!group) return
  editingGroupId = groupId
  editorTitle.textContent = `Channels in ${group.name}`
  editorChannels.replaceChildren()
  const sourceChannels = videoChannels.filter((channel)=>channel && channel.id !== group.id)
  if(!sourceChannels.length){
    const note = document.createElement('p')
    note.className = 'editor-empty'
    note.textContent = 'Save a video from a channel first, then hold this custom channel to add it.'
    editorChannels.appendChild(note)
  }
  sourceChannels.forEach((channel)=>{
    const label = document.createElement('label')
    label.className = 'editor-channel'
    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.value = channel.id
    checkbox.checked = Array.isArray(group.memberIds) && group.memberIds.includes(channel.id)
    const name = document.createElement('span')
    name.textContent = channel.name || 'YouTube channel'
    label.append(checkbox, name)
    editorChannels.appendChild(label)
  })
  groupEditor.hidden = false
}

async function saveGroupMembers(){
  const groupIndex = videoChannels.findIndex((channel)=>channel && channel.id === editingGroupId)
  if(groupIndex < 0) return
  const memberIds = Array.from(editorChannels.querySelectorAll('input[type="checkbox"]:checked'))
    .map((checkbox)=>checkbox.value)
  const next = videoChannels.slice()
  next[groupIndex] = {...next[groupIndex], memberIds}
  await chrome.storage.local.set({[VIDEO_CHANNELS_KEY]:next})
  groupEditor.hidden = true
  setStatus('Custom channel membership updated.')
  await loadLibrary()
}

async function removeVideoChannel(channelId){
  const channel = videoChannels.find((item)=>item && item.id === channelId)
  if(!channel) return
  let nextChannels
  let nextIgnored = ignoredChannelIds
  let nextVideos = videoItems
  if(channel.kind === 'custom'){
    nextChannels = videoChannels
      .filter((item)=>item.id !== channelId)
      .map((item)=>item && item.kind === 'custom'
        ? {...item, memberIds:(Array.isArray(item.memberIds) ? item.memberIds : []).filter((id)=>id !== channelId)}
        : item)
  }else{
    nextChannels = videoChannels.filter((item)=>item.id !== channelId)
    nextIgnored = Array.from(new Set([...ignoredChannelIds, channelId]))
    nextVideos = videoItems.map((item)=>item.channelId === channelId
      ? {...item, channelId:'uncategorized'}
      : item)
    nextChannels = nextChannels.map((item)=>item && item.kind === 'custom'
      ? {...item, memberIds:(Array.isArray(item.memberIds) ? item.memberIds : []).filter((id)=>id !== channelId)}
      : item)
  }
  await chrome.storage.local.set({
    [VIDEO_CHANNELS_KEY]:nextChannels,
    [VIDEO_ITEMS_KEY]:nextVideos,
    [IGNORED_CHANNELS_KEY]:nextIgnored
  })
  activeFilterId = 'all'
  setStatus(channel.kind === 'custom'
    ? `Removed custom channel “${channel.name}”.`
    : `Removed “${channel.name}”; its videos are now Uncategorized.`)
}

async function removeLibraryGroup(groupId){
  const group = libraryGroups.find((item)=>item && item.id === groupId)
  if(!group) return
  await chrome.storage.local.set({
    [LIBRARY_GROUPS_KEY]:libraryGroups.filter((item)=>item.id !== groupId),
    [LIBRARY_ITEMS_KEY]:libraryItems.map((item)=>item.groupId === groupId ? {...item, groupId:''} : item)
  })
  activeFilterId = 'all'
  setStatus(`Removed group “${group.name}”; its items are now Ungrouped.`)
}

async function removeSavedItem(id, isVideo){
  if(isVideo){
    const next = videoItems.filter((item)=>item.id !== id)
    await chrome.storage.local.set({[VIDEO_ITEMS_KEY]:next})
    videoItems = next
  }else{
    const next = libraryItems.filter((item)=>item.id !== id)
    await chrome.storage.local.set({[LIBRARY_ITEMS_KEY]:next})
    libraryItems = next
  }
  renderItems()
  setStatus(isVideo ? 'Removed video from Library.' : 'Removed item from Book.')
}

function showError(error){
  setStatus(error && error.message ? error.message : 'Could not update your Library.', true)
}

videosTab.addEventListener('click', ()=>setTab('videos'))
libraryTab.addEventListener('click', ()=>setTab('library'))
searchInput.addEventListener('input', renderItems)
createForm.addEventListener('submit', (event)=>{
  event.preventDefault()
  createFilter().catch(showError)
})
document.getElementById('editor-save').addEventListener('click', ()=>saveGroupMembers().catch(showError))
document.getElementById('editor-cancel').addEventListener('click', ()=>{ groupEditor.hidden = true })

chrome.storage.onChanged.addListener((changes, area)=>{
  if(area === 'local' && Object.keys(DEFAULTS).some((key)=>changes[key])){
    loadLibrary().catch(showError)
  }
})

loadLibrary().catch(showError)
