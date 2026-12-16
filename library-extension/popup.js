const LIBRARY_ITEMS_KEY = 'ytLibraryItems_v1'
const LIBRARY_GROUPS_KEY = 'ytLibraryGroups_v1'
const VIDEO_ITEMS_KEY = 'ytLibraryVideos_v1'
const VIDEO_CHANNELS_KEY = 'ytVideoChannels_v1'
chrome.action.setBadgeText({text:''})
chrome.action.setTitle({title:'Open Library; right-click for save actions'})
const DEFAULTS = {
  [LIBRARY_ITEMS_KEY]:[],
  [LIBRARY_GROUPS_KEY]:[],
  [VIDEO_ITEMS_KEY]:[],
  [VIDEO_CHANNELS_KEY]:[]
}

const videosTab = document.getElementById('videos-tab')
const libraryTab = document.getElementById('library-tab')
const filterList = document.getElementById('filter-list')
const libraryList = document.getElementById('library-list')
const statusElement = document.getElementById('status')
const createForm = document.getElementById('create-form')
const createLabel = document.getElementById('create-label')
const createInput = document.getElementById('group-name')
const createButton = document.getElementById('create-button')
const saveCurrentTabButton = document.getElementById('save-current-tab')

let activeTab = 'videos'
let activeFilterId = 'all'
let assignmentGroupId = ''
let libraryItems = []
let libraryGroups = []
let videoItems = []
let videoChannels = []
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
  assignmentGroupId = ''
  videosTab.classList.toggle('active', tab === 'videos')
  libraryTab.classList.toggle('active', tab === 'library')
  videosTab.setAttribute('aria-selected', String(tab === 'videos'))
  libraryTab.setAttribute('aria-selected', String(tab === 'library'))
  createLabel.textContent = tab === 'videos' ? 'New video group' : 'New group'
  createInput.placeholder = 'Group name'
  createButton.textContent = 'Create group'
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
      ...videoChannels.filter((group)=>group && group.kind === 'custom' && typeof group.id === 'string')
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
    row.classList.toggle('assigning', assignmentGroupId === filter.id)
    row.textContent = filter.name || 'Unnamed'
    row.title = filter.id === 'all' || filter.id === 'ungrouped'
      ? filter.name
      : `${filter.name} — right-click to add items; hold to delete`
    row.addEventListener('click', ()=>{
      if(holdTriggered){
        holdTriggered = false
        return
      }
      activeFilterId = filter.id
      render()
    })
    if(filter.id !== 'all' && filter.id !== 'ungrouped'){
      row.addEventListener('contextmenu', (event)=>{
        event.preventDefault()
        assignmentGroupId = assignmentGroupId === filter.id ? '' : filter.id
        if(assignmentGroupId){
          activeFilterId = 'all'
          setStatus(`Select items to add to “${filter.name}”. Right-click the group again to finish.`)
        }else{
          setStatus('Group selection finished.')
        }
        render()
      })
      addLongPressDelete(row, filter)
    }
    filterList.appendChild(row)
  })
}

function addLongPressDelete(element, filter){
  let timer = 0
  element.addEventListener('pointerdown', (event)=>{
    if(event.button !== 0) return
    holdTriggered = false
    timer = window.setTimeout(()=>{
      holdTriggered = true
      const confirmed = window.confirm(`Delete “${filter.name}” and remove it from its items?`)
      if(confirmed){
        const remove = activeTab === 'videos' ? removeVideoChannel : removeLibraryGroup
        remove(filter.id).catch(showError)
      }
      window.setTimeout(()=>{ holdTriggered = false }, 1000)
    }, 650)
  })
  ;['pointerup','pointerleave','pointercancel'].forEach((eventName)=>{
    element.addEventListener(eventName, ()=>window.clearTimeout(timer))
  })
}

function renderItems(){
  const items = activeTab === 'videos' ? videoItems : libraryItems
  const filtered = items.filter((item)=>{
    const matchesFilter = activeTab === 'videos'
      ? matchesVideoFilter(item)
      : matchesLibraryFilter(item)
    return matchesFilter
  })

  libraryList.replaceChildren()
  if(!filtered.length){
    const empty = document.createElement('p')
    empty.className = 'empty-state'
    empty.textContent = items.length
      ? 'No matching saved items.'
      : activeTab === 'videos'
        ? 'No videos saved yet. Right-click a YouTube video and choose “Save to Library”.'
            : 'No items saved yet. Right-click a page, link, or PDF and choose “Save to Library”.'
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
    link.addEventListener('click', (event)=>{
      if(!assignmentGroupId) return
      event.preventDefault()
      assignItemToGroup(item).catch(showError)
    })

    const title = document.createElement('span')
    title.className = 'item-title'
    title.textContent = item.title || getDomain(item.url)
    const detail = document.createElement('span')
    detail.className = 'item-domain'
    detail.textContent = activeTab === 'videos'
      ? (item.channelName || 'No channel detected')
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
  if(activeFilterId === 'all') return !item.groupId
  if(item.groupId) return item.groupId === activeFilterId
  const channel = videoChannels.find((candidate)=>candidate && candidate.id === activeFilterId)
  if(!channel) return false
  return matchesVideoChannel(channel, item, new Set())
}

function matchesVideoChannel(channel, item, visited){
  if(visited.has(channel.id)) return false
  if(channel.kind !== 'custom'){
    return item.channelId === channel.id
  }
  const nextVisited = new Set(visited)
  nextVisited.add(channel.id)
  const memberIds = Array.isArray(channel.memberIds) ? channel.memberIds : []
  return item.channelId === channel.id || memberIds.some((memberId)=>{
    const member = videoChannels.find((candidate)=>candidate && candidate.id === memberId)
    return member
      ? matchesVideoChannel(member, item, nextVisited)
      : item.channelId === memberId
  })
}

function matchesLibraryFilter(item){
  if(activeFilterId === 'all') return !item.groupId
  if(activeFilterId === 'ungrouped') return !item.groupId
  return item.groupId === activeFilterId
}

function normalizeVideoChannelId(channelId){
  if(typeof channelId !== 'string' || !channelId) return ''
  if(channelId.startsWith('name:')) return `name:${channelId.slice(5).trim().toLowerCase().replace(/\s+/g, ' ')}`
  try{
    const url = new URL(channelId)
    if(!['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) return channelId
    const path = url.pathname.match(/^\/(@[^/]+|channel\/[^/]+|user\/[^/]+|c\/[^/]+|browse\/UC[^/]+)/)?.[1]
    return path ? `https://www.youtube.com/${path}` : channelId
  }catch(e){
    return channelId
  }
}

function getVideoChannelId(item){
  return [item.channelUrl, item.sourceChannelId, item.channelId]
    .find((channelId)=>typeof channelId === 'string' && channelId && channelId !== 'uncategorized') || ''
}

function normalizeVideoGroups(items, groups){
  const customGroups = groups.filter((group)=>group && group.kind === 'custom')
  const groupIds = new Set(customGroups.map((group)=>group.id))
  const normalizedItems = items.map((item)=>{
    if(!item) return item
    if(item.groupId && groupIds.has(item.groupId)) return item
    const channelId = normalizeVideoChannelId(getVideoChannelId(item))
    const associatedGroup = channelId
      ? customGroups.find((group)=>Array.isArray(group.memberIds)
        && group.memberIds.some((memberId)=>normalizeVideoChannelId(memberId) === channelId))
      : null
    const groupId = associatedGroup ? associatedGroup.id : ''
    return item.groupId === groupId ? item : {...item, groupId}
  })
  return {items:normalizedItems, groups:customGroups}
}

function renderData(result){
  libraryItems = Array.isArray(result[LIBRARY_ITEMS_KEY]) ? result[LIBRARY_ITEMS_KEY].filter((item)=>item && typeof item.url === 'string') : []
  libraryGroups = Array.isArray(result[LIBRARY_GROUPS_KEY]) ? result[LIBRARY_GROUPS_KEY] : []
  videoItems = Array.isArray(result[VIDEO_ITEMS_KEY]) ? result[VIDEO_ITEMS_KEY].filter((item)=>item && typeof item.url === 'string') : []
  videoChannels = Array.isArray(result[VIDEO_CHANNELS_KEY])
    ? result[VIDEO_CHANNELS_KEY].filter((group)=>group && group.kind === 'custom')
    : []
  const assignmentGroups = activeTab === 'videos' ? videoChannels : libraryGroups
  if(assignmentGroupId && !assignmentGroups.some((group)=>group && group.id === assignmentGroupId)){
    assignmentGroupId = ''
  }
  render()
}

async function loadLibrary(){
  const result = await chrome.storage.local.get(DEFAULTS)
  const videos = Array.isArray(result[VIDEO_ITEMS_KEY]) ? result[VIDEO_ITEMS_KEY] : []
  const groups = Array.isArray(result[VIDEO_CHANNELS_KEY]) ? result[VIDEO_CHANNELS_KEY] : []
  const normalized = normalizeVideoGroups(videos, groups)
  const groupsChanged = normalized.groups.length !== groups.length
  const videosChanged = normalized.items.some((item, index)=>item !== videos[index])
  if(groupsChanged || videosChanged){
    await chrome.storage.local.set({
      [VIDEO_ITEMS_KEY]:normalized.items,
      [VIDEO_CHANNELS_KEY]:normalized.groups
    })
    result[VIDEO_ITEMS_KEY] = normalized.items
    result[VIDEO_CHANNELS_KEY] = normalized.groups
  }
  renderData(result)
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
    activeFilterId = 'all'
    assignmentGroupId = group.id
    setStatus(`Created video group “${name}”. Select videos to add; right-click the group to finish.`)
  }else{
    const group = {id:uid(), name}
    await chrome.storage.local.set({[LIBRARY_GROUPS_KEY]:[...libraryGroups, group]})
    activeFilterId = 'all'
    assignmentGroupId = group.id
    setStatus(`Created Book group “${name}”. Select items to add; right-click the group to finish.`)
  }
  createInput.value = ''
  await loadLibrary()
}

async function removeVideoChannel(channelId){
  const group = videoChannels.find((item)=>item && item.id === channelId && item.kind === 'custom')
  if(!group) return
  const nextChannels = videoChannels.filter((item)=>item.id !== channelId)
  const nextVideos = videoItems.map((item)=>item.groupId === channelId
    ? {...item, groupId:''}
    : item)
  await chrome.storage.local.set({
    [VIDEO_CHANNELS_KEY]:nextChannels,
    [VIDEO_ITEMS_KEY]:nextVideos
  })
  activeFilterId = 'all'
  if(assignmentGroupId === channelId) assignmentGroupId = ''
  setStatus(`Removed video group “${group.name}”; its videos are now ungrouped.`)
  await loadLibrary()
}

async function removeLibraryGroup(groupId){
  const group = libraryGroups.find((item)=>item && item.id === groupId)
  if(!group) return
  await chrome.storage.local.set({
    [LIBRARY_GROUPS_KEY]:libraryGroups.filter((item)=>item.id !== groupId),
    [LIBRARY_ITEMS_KEY]:libraryItems.map((item)=>item.groupId === groupId ? {...item, groupId:''} : item)
  })
  activeFilterId = 'all'
  if(assignmentGroupId === groupId) assignmentGroupId = ''
  setStatus(`Removed group “${group.name}”; its items are now Ungrouped.`)
  await loadLibrary()
}

function assignVideoToGroup(item, group){
  return {...item, groupId:group.id}
}

async function assignItemToGroup(item){
  if(activeTab === 'videos'){
    const group = videoChannels.find((candidate)=>candidate && candidate.id === assignmentGroupId && candidate.kind === 'custom')
    if(!group) throw new Error('The selected video group no longer exists')
    const sourceChannelId = normalizeVideoChannelId(getVideoChannelId(item))
    const hasChannel = typeof sourceChannelId === 'string'
      && sourceChannelId
      && sourceChannelId !== 'uncategorized'
    const groupMemberIds = Array.isArray(group.memberIds) ? group.memberIds : []
    const alreadyAssociated = groupMemberIds.some((memberId)=>{
      return normalizeVideoChannelId(memberId) === sourceChannelId
    })
    if(item.groupId === group.id && (!hasChannel || alreadyAssociated)){
      setStatus(`“${item.title || 'Video'}” is already in “${group.name}”.`)
      return
    }
    const nextGroups = videoChannels.map((candidate)=>{
      if(candidate.kind !== 'custom') return candidate
      const memberIds = Array.isArray(candidate.memberIds) ? candidate.memberIds : []
      const withoutChannel = hasChannel
        ? memberIds.filter((memberId)=>normalizeVideoChannelId(memberId) !== sourceChannelId)
        : memberIds
      return candidate.id === group.id && hasChannel
        ? {...candidate, memberIds:Array.from(new Set([...withoutChannel, sourceChannelId]))}
        : withoutChannel.length !== memberIds.length
          ? {...candidate, memberIds:withoutChannel}
          : candidate
    })
    const next = videoItems.map((candidate)=>candidate.id === item.id ? assignVideoToGroup(candidate, group) : candidate)
    await chrome.storage.local.set({
      [VIDEO_ITEMS_KEY]:next,
      [VIDEO_CHANNELS_KEY]:nextGroups
    })
    videoItems = next
    videoChannels = nextGroups
  }else{
    const group = libraryGroups.find((candidate)=>candidate && candidate.id === assignmentGroupId)
    if(!group) throw new Error('The selected Book group no longer exists')
    if(item.groupId === group.id){
      setStatus(`“${item.title || 'Item'}” is already in “${group.name}”.`)
      return
    }
    const next = libraryItems.map((candidate)=>candidate.id === item.id
      ? {...candidate, groupId:group.id}
      : candidate)
    await chrome.storage.local.set({[LIBRARY_ITEMS_KEY]:next})
    libraryItems = next
  }
  renderItems()
  const group = activeTab === 'videos'
    ? videoChannels.find((candidate)=>candidate && candidate.id === assignmentGroupId)
    : libraryGroups.find((candidate)=>candidate && candidate.id === assignmentGroupId)
  setStatus(`Added “${item.title || 'Item'}” to “${group ? group.name : 'group'}”.`)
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

async function saveCurrentTab(){
  saveCurrentTabButton.disabled = true
  setStatus('Saving current tab...')
  try{
    const response = await chrome.runtime.sendMessage({type:'save-current-tab-to-library'})
    if(!response || response.error || !response.saved){
      throw new Error(response && response.error ? response.error : 'Could not save the current tab')
    }
    if(response.saved.kind === 'video'){
      setTab('videos')
      activeFilterId = response.saved.groupId || 'all'
    }else{
      setTab('library')
      activeFilterId = 'all'
    }
    assignmentGroupId = ''
    await loadLibrary()
    setStatus(response.saved.channelName
      ? `Saved to ${response.saved.channelName}.`
      : 'Saved to Library.')
  }catch(error){
    showError(error)
  }finally{
    saveCurrentTabButton.disabled = false
  }
}

videosTab.addEventListener('click', ()=>setTab('videos'))
libraryTab.addEventListener('click', ()=>setTab('library'))
saveCurrentTabButton.addEventListener('click', ()=>saveCurrentTab())
createForm.addEventListener('submit', (event)=>{
  event.preventDefault()
  createFilter().catch(showError)
})

chrome.storage.onChanged.addListener((changes, area)=>{
  if(area === 'local' && Object.keys(DEFAULTS).some((key)=>changes[key])){
    loadLibrary().catch(showError)
  }
})

loadLibrary().catch(showError)
