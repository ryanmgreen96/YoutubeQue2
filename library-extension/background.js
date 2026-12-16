const LIBRARY_ITEMS_KEY = 'ytLibraryItems_v1'
const VIDEO_ITEMS_KEY = 'ytLibraryVideos_v1'
const VIDEO_CHANNELS_KEY = 'ytVideoChannels_v1'
const QUICK_SAVE_EXTENSION_ID = 'hjnckbkecjcjepgnjikoogaceofgcioh'

chrome.runtime.onInstalled.addListener(()=>{
  migrateLegacyYouTubeVideos().catch((error)=>{
    console.error('Could not move older YouTube saves into Library', error)
  })
  rebuildContextMenus()
})
chrome.runtime.onStartup.addListener(()=>{
  migrateLegacyYouTubeVideos().catch((error)=>{
    console.error('Could not move older YouTube saves into Library', error)
  })
  rebuildContextMenus()
})
function rebuildContextMenus(){
  chrome.contextMenus.removeAll(()=>{
    createLibraryContextMenu({
      id:'save-to-library',
      title:'Save to Library',
      contexts:['page','link','video']
    })
    createLibraryContextMenu({
      id:'save-current-tab',
      title:'Save current tab to Library',
      contexts:['action']
    })
  })
}

function createLibraryContextMenu(properties){
  chrome.contextMenus.create(properties, ()=>{
    const error = chrome.runtime.lastError
    if(error) console.error(`Could not create Library menu "${properties.id}"`, error.message)
  })
}

chrome.contextMenus.onClicked.addListener((info, tab)=>{
  if(info.menuItemId === 'save-current-tab'){
    const modifiers = Array.isArray(info.modifiers) ? info.modifiers : []
    const closeAfterSave = modifiers.includes('Ctrl')
      || modifiers.includes('MacCtrl')
    saveCurrentTabToLibrary(tab, closeAfterSave).catch((error)=>{
      console.error('Could not save current tab to Library', error)
    })
    return
  }

  const targetUrl = info.linkUrl || info.pageUrl || (tab && tab.url) || ''
  if(isPrimeUrl(targetUrl)){
    const title = typeof info.selectionText === 'string' ? info.selectionText.trim() : ''
    savePrimeVideo(targetUrl, title || (tab && tab.title) || '')
      .then(showSavedFeedback)
      .catch((error)=>console.error('Could not save Prime Video link to Library', error))
    return
  }
  if(isYouTubeVideoUrl(targetUrl)){
    const save = info.linkUrl
      ? saveLinkedVideo(tab, targetUrl, info)
      : saveCurrentVideo(tab)
    save.then(showSavedFeedback).catch((error)=>console.error('Could not save video to Library', error))
    return
  }

  const url = targetUrl
  getLibraryItemTitle(info, tab, url)
    .then((title)=>saveLibraryItem(url, title))
    .then(showSavedFeedback)
    .catch((error)=>console.error('Could not save item to Book', error))
})

if(chrome.runtime.onMessage){
  chrome.runtime.onMessage.addListener((message, sender, sendResponse)=>{
    if(!message) return
    if(message.type === 'fetch-video-published-at'){
      const videoId = typeof message.videoId === 'string' ? message.videoId : ''
      if(!/^[\w-]{11}$/.test(videoId)){
        sendResponse({error:'Invalid YouTube video ID'})
        return
      }
      fetchYouTubePublishDate(videoId).then((publishedAt)=>sendResponse({publishedAt})).catch((error)=>{
        console.error('Could not fetch YouTube publication time', error)
        sendResponse({error:error && error.message ? error.message : 'Could not fetch video publication time'})
      })
      return true
    }
    if(message.type !== 'save-current-tab-to-library') return
    saveCurrentTabToLibrary().then((saved)=>sendResponse({saved})).catch((error)=>{
      sendResponse({error:error && error.message ? error.message : 'Could not save the current tab'})
    })
    return true
  })
}

if(chrome.runtime.onMessageExternal){
  chrome.runtime.onMessageExternal.addListener((message, sender, sendResponse)=>{
    if(sender.id !== QUICK_SAVE_EXTENSION_ID || !message || message.type !== 'quick-save-current-tab') return
    saveCurrentTabToLibrary().then((saved)=>sendResponse({saved})).catch((error)=>{
      sendResponse({error:error && error.message ? error.message : 'Could not save the current tab'})
    })
    return true
  })
}

async function saveCurrentTabToLibrary(tab, closeAfterSave=false){
  const activeTab = tab && typeof tab.url === 'string'
    ? tab
    : (await chrome.tabs.query({active:true, lastFocusedWindow:true}))[0]
  if(!activeTab || typeof activeTab.url !== 'string'){
    throw new Error('Could not read the current tab')
  }
  const isVideo = isYouTubeVideoUrl(activeTab.url)
  const isPrimeVideo = isPrimeUrl(activeTab.url)
  let saved
  if(isPrimeVideo){
    saved = await savePrimeVideo(activeTab.url, activeTab.title || '')
  }else if(isVideo){
    saved = await saveCurrentVideo(activeTab)
  }else{
    saved = await saveLibraryItem(activeTab.url, activeTab.title || '')
  }
  if(closeAfterSave){
    if(typeof activeTab.id !== 'number') throw new Error('Could not close the saved tab')
    await chrome.tabs.remove(activeTab.id)
  }
  await showSavedFeedback(isPrimeVideo || isVideo ? saved : null)
  if(isPrimeVideo || isVideo){
    return {
      kind:'video',
      title:saved.title,
      channelId:saved.channelId,
      groupId:saved.groupId,
      channelName:saved.channelName
    }
  }
  return {kind:'book', title:saved.item.title}
}

async function showSavedFeedback(saved){
  await chrome.action.setBadgeBackgroundColor({color:'#58a77d'})
  await chrome.action.setBadgeText({text:'✓'})
  const title = saved && saved.channelName
    ? `Saved to ${saved.channelName}`
    : 'Saved to Library'
  await chrome.action.setTitle({title})
}

async function getLibraryItemTitle(info, tab, url){
  const selectionTitle = typeof info.selectionText === 'string' ? info.selectionText.trim() : ''
  if(info.linkUrl){
    const linkTitle = isArchivePage(tab) ? await getLinkTitle(tab, info.linkUrl) : ''
    return linkTitle || selectionTitle || fallbackTitleFromUrl(url)
  }
  if(url === (tab && tab.url)){
    return (tab && typeof tab.title === 'string' ? tab.title.trim() : '') || selectionTitle || fallbackTitleFromUrl(url)
  }
  return selectionTitle || fallbackTitleFromUrl(url)
}

async function migrateLegacyYouTubeVideos(){
  const result = await chrome.storage.local.get({
    [LIBRARY_ITEMS_KEY]:[],
    [VIDEO_ITEMS_KEY]:[]
  })
  const oldItems = Array.isArray(result[LIBRARY_ITEMS_KEY]) ? result[LIBRARY_ITEMS_KEY] : []
  const legacyVideos = []
  const remainingItems = []
  oldItems.forEach((item)=>{
    if(!item || typeof item.url !== 'string'){
      remainingItems.push(item)
      return
    }
    try{
      const url = new URL(item.url)
      const videoId = isYouTubeUrl(url) ? getYouTubeVideoId(url) : ''
      if(!videoId){
        remainingItems.push(item)
        return
      }
      legacyVideos.push({
        ...item,
        videoId,
        url:`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`,
        channelId:'uncategorized',
        channelName:typeof item.channelName === 'string' ? item.channelName : '',
        channelUrl:typeof item.channelUrl === 'string' ? item.channelUrl : '',
        sourceChannelId:typeof item.sourceChannelId === 'string' ? item.sourceChannelId : ''
      })
    }catch(e){
      remainingItems.push(item)
    }
  })
  if(!legacyVideos.length) return

  let videos = Array.isArray(result[VIDEO_ITEMS_KEY]) ? result[VIDEO_ITEMS_KEY] : []
  legacyVideos.reverse().forEach((item)=>{
    const alreadyPresent = videos.some((video)=>video && (
      video.videoId === item.videoId || video.url === item.url
    ))
    if(!alreadyPresent) videos.unshift(item)
  })
  await chrome.storage.local.set({
    [LIBRARY_ITEMS_KEY]:remainingItems,
    [VIDEO_ITEMS_KEY]:videos
  })
}

async function saveCurrentVideo(tab){
  if(!tab || typeof tab.url !== 'string'){
    throw new Error('Could not read the current tab')
  }
  const parsedUrl = new URL(tab.url)
  if(!isYouTubeUrl(parsedUrl)){
    throw new Error('Open a YouTube video before saving it')
  }

  const metadata = await getVideoMetadata(tab)
  return saveYouTubeVideo(parsedUrl.href, metadata, tab.title)
}

async function saveLinkedVideo(tab, url, info){
  if(!tab || typeof tab.id !== 'number'){
    throw new Error('Could not read the current tab')
  }
  const metadata = await getLinkedVideoMetadata(tab, url)
  const selectionTitle = typeof info.selectionText === 'string' ? info.selectionText.trim() : ''
  return saveYouTubeVideo(url, metadata, selectionTitle)
}

async function savePrimeVideo(rawUrl, fallbackTitle=''){
  let parsedUrl
  try{
    parsedUrl = new URL(rawUrl)
  }catch(e){
    throw new Error('This Prime Video page does not have a valid URL')
  }
  if(!isPrimeUrl(parsedUrl)){
    throw new Error('This page is not on Prime Video')
  }

  const result = await chrome.storage.local.get({
    [VIDEO_ITEMS_KEY]: [],
    [VIDEO_CHANNELS_KEY]: []
  })
  const videos = Array.isArray(result[VIDEO_ITEMS_KEY]) ? result[VIDEO_ITEMS_KEY] : []
  const channels = Array.isArray(result[VIDEO_CHANNELS_KEY])
    ? result[VIDEO_CHANNELS_KEY].filter((group)=>group && group.kind === 'custom')
    : []
  const channelId = 'provider:prime-video'
  const channelName = 'Prime Video'
  const associatedGroup = channels.find((group)=>Array.isArray(group.memberIds)
    && group.memberIds.some((memberId)=>normalizeVideoChannelId(memberId) === channelId))
  const detailId = parsedUrl.pathname.match(/\/detail\/([^/?]+)/)?.[1]
    || parsedUrl.pathname.match(/\/(storefront|offers\/[^/?]+)/)?.[1]
    || parsedUrl.hostname
  const videoId = `prime:${detailId}`
  const existingVideo = videos.find((video)=>video && (
    video.videoId === videoId || video.url === parsedUrl.href
  ))
  const previousGroup = existingVideo && channels.find((group)=>group.id === existingVideo.groupId)
  const title = cleanPrimeTitle(fallbackTitle)
    || fallbackTitleFromUrl(parsedUrl.href)
  const item = {
    id:uid(),
    videoId,
    url:parsedUrl.href,
    title,
    created:new Date().toISOString(),
    channelId,
    channelName,
    channelUrl:'https://www.primevideo.com/',
    sourceChannelId:channelId,
    groupId:associatedGroup ? associatedGroup.id : (previousGroup ? previousGroup.id : '')
  }
  const updatedVideos = upsertSavedLibraryItem(videos, item)
  await chrome.storage.local.set({
    [VIDEO_ITEMS_KEY]:updatedVideos.items,
    [VIDEO_CHANNELS_KEY]:channels
  })
  return item
}

async function saveYouTubeVideo(rawUrl, metadata, fallbackTitle=''){
  const parsedUrl = new URL(rawUrl)
  const videoId = getYouTubeVideoId(parsedUrl)
  if(!videoId){
    throw new Error('This YouTube page does not contain a video')
  }

  const result = await chrome.storage.local.get({
    [VIDEO_ITEMS_KEY]: [],
    [VIDEO_CHANNELS_KEY]: []
  })
  const videos = Array.isArray(result[VIDEO_ITEMS_KEY]) ? result[VIDEO_ITEMS_KEY] : []
  const channels = Array.isArray(result[VIDEO_CHANNELS_KEY])
    ? result[VIDEO_CHANNELS_KEY].filter((group)=>group && group.kind === 'custom')
    : []
  const channelUrl = normalizeYouTubeChannelUrl(metadata.channelUrl)
  const channelName = (typeof metadata.channelName === 'string' ? metadata.channelName.trim() : '')
    || channelNameFromUrl(channelUrl)
  const nameChannelId = channelName ? `name:${channelName.toLowerCase().replace(/\s+/g, ' ')}` : ''
  const channelId = channelUrl || nameChannelId
  const associatedGroup = channelId
    ? channels.find((group)=>Array.isArray(group.memberIds)
      && group.memberIds.some((memberId)=>sameYouTubeChannelId(memberId, channelId)))
    : null
  const existingVideo = videos.find((video)=>video && (
    video.videoId === videoId || video.url === `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`
  ))
  const previousGroup = existingVideo && channels.find((group)=>group.id === existingVideo.groupId)
  const groupId = associatedGroup ? associatedGroup.id : (previousGroup ? previousGroup.id : '')
  const item = {
    id:uid(),
    videoId,
    url:`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`,
    title:usableVideoTitle(metadata.title) || usableVideoTitle(fallbackTitle) || `YouTube video ${videoId}`,
    created:new Date().toISOString(),
    channelId:channelId || 'uncategorized',
    channelName,
    channelUrl,
    sourceChannelId:channelId,
    groupId,
    publishedAt:typeof metadata.publishedAt === 'string' ? metadata.publishedAt : ''
  }
  const updatedVideos = upsertSavedLibraryItem(videos, item)
  await chrome.storage.local.set({
    [VIDEO_ITEMS_KEY]:updatedVideos.items,
    [VIDEO_CHANNELS_KEY]:channels
  })
  return item
}

function sameYouTubeChannelId(left, right){
  if(typeof left !== 'string' || typeof right !== 'string') return false
  if(left === right) return true
  const normalizedLeft = normalizeYouTubeChannelUrl(left)
  const normalizedRight = normalizeYouTubeChannelUrl(right)
  return Boolean(normalizedLeft && normalizedRight && normalizedLeft === normalizedRight)
}

function normalizeYouTubeChannelUrl(rawUrl){
  if(typeof rawUrl !== 'string' || !rawUrl.trim()) return ''
  try{
    const url = new URL(rawUrl)
    if(!['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)) return ''
    const path = url.pathname.match(/^\/(@[^/]+|channel\/[^/]+|user\/[^/]+|c\/[^/]+|browse\/UC[^/]+)/)?.[1]
    return path ? `https://www.youtube.com/${path}` : ''
  }catch(e){
    return ''
  }
}

function channelNameFromUrl(channelUrl){
  if(!channelUrl) return ''
  try{
    const path = new URL(channelUrl).pathname
    return path.startsWith('/@') ? path.split('/')[1] : 'YouTube channel'
  }catch(e){
    return ''
  }
}

function getVideoMetadata(tab){
  if(typeof tab.id !== 'number'){
    return Promise.resolve({})
  }
  return requestPageMessage(tab, {type:'get-youtube-video-metadata'}).catch((error)=>{
    console.warn('Could not read YouTube video metadata', error)
    return {}
  }).then((metadata)=>enrichVideoMetadata(tab.url, metadata))
}

function getLinkedVideoMetadata(tab, url){
  return requestPageMessage(tab, {type:'get-youtube-video-link-metadata', url}).catch((error)=>{
    console.warn('Could not read YouTube sidebar video metadata', error)
    return {}
  }).then((metadata)=>enrichVideoMetadata(url, metadata, true))
}

async function fetchYouTubePublishDate(videoId){
  const response = await fetch(`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`, {
    credentials:'omit',
    headers:{Accept:'text/html'}
  })
  if(!response.ok){
    throw new Error(`YouTube watch-page lookup failed with status ${response.status}`)
  }
  const html = await response.text()
  const candidates = [
    ...Array.from(html.matchAll(/"(?:publishDate|uploadDate|datePublished)"\s*:\s*"([^"]+)"/gi), match=>match[1]),
    ...Array.from(html.matchAll(/<meta[^>]+itemprop=["']datePublished["'][^>]+content=["']([^"']+)["']/gi), match=>match[1])
  ]
  for(const candidate of candidates){
    const timestamp = Date.parse(candidate)
    if(Number.isFinite(timestamp)) return new Date(timestamp).toISOString()
  }
  return ''
}

async function enrichVideoMetadata(videoUrl, metadata, preferOembed=false){
  const pageMetadata = metadata && typeof metadata === 'object' ? metadata : {}
  const title = usableVideoTitle(pageMetadata.title)
  const channelUrl = normalizeYouTubeChannelUrl(pageMetadata.channelUrl)
  const channelName = typeof pageMetadata.channelName === 'string' ? pageMetadata.channelName.trim() : ''
  if(typeof fetch !== 'function') return pageMetadata

  let publishedAt = typeof pageMetadata.publishedAt === 'string'
    ? pageMetadata.publishedAt
    : ''
  try{
    const videoId = getYouTubeVideoId(new URL(videoUrl))
    if(!videoId) return pageMetadata
    const canonicalUrl = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`
    try{
      publishedAt = await fetchYouTubePublishDate(videoId) || publishedAt
    }catch(error){
      console.warn('Could not fetch YouTube publish time', error)
    }
    if(!preferOembed && title && channelUrl && channelName){
      return {...pageMetadata, publishedAt}
    }
    const response = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(canonicalUrl)}&format=json`)
    if(!response.ok){
      console.warn('YouTube did not return fallback video metadata', response.status)
      return {...pageMetadata, publishedAt}
    }
    const fallback = await response.json()
    if(!fallback || typeof fallback !== 'object') throw new Error('YouTube returned invalid fallback metadata')
    const oembedTitle = usableVideoTitle(fallback.title)
    const oembedChannelName = typeof fallback.author_name === 'string' ? fallback.author_name.trim() : ''
    return {
      ...pageMetadata,
      title:(preferOembed ? oembedTitle || title : title || oembedTitle) || pageMetadata.title || '',
      channelName:(preferOembed ? oembedChannelName || channelName : channelName || oembedChannelName),
      channelUrl:(preferOembed ? normalizeYouTubeChannelUrl(fallback.author_url) : '')
        || channelUrl
        || normalizeYouTubeChannelUrl(fallback.author_url),
      publishedAt
    }
  }catch(error){
    console.warn('Could not fetch fallback YouTube video metadata', error)
    return {...pageMetadata, publishedAt}
  }
}

function getLinkTitle(tab, url){
  if(!tab || typeof tab.id !== 'number'){
    return Promise.resolve('')
  }
  return requestPageMessage(tab, {type:'get-library-link-title', url}).then((result)=>{
    return typeof result.title === 'string' ? result.title.trim() : ''
  }).catch((error)=>{
    console.warn('Could not read the Archive.org link title', error)
    return ''
  })
}

async function requestPageMessage(tab, message){
  try{
    return await sendTabMessage(tab.id, message)
  }catch(firstError){
    try{
      await chrome.scripting.executeScript({
        target:{tabId:tab.id},
        files:['contentScript.js']
      })
      return await sendTabMessage(tab.id, message)
    }catch(error){
      throw new Error(error && error.message ? error.message : firstError.message)
    }
  }
}

function sendTabMessage(tabId, message){
  return new Promise((resolve, reject)=>{
    chrome.tabs.sendMessage(tabId, message, (response)=>{
      const error = chrome.runtime.lastError
      if(error){
        reject(new Error(error.message))
        return
      }
      if(!response || typeof response !== 'object'){
        reject(new Error('The page did not return metadata'))
        return
      }
      resolve(response)
    })
  })
}

function isArchivePage(tab){
  try{
    const hostname = new URL(tab && tab.url || '').hostname
    return hostname === 'archive.org' || hostname.endsWith('.archive.org')
  }catch(e){
    return false
  }
}

function isPrimeUrl(rawUrl){
  try{
    const url = typeof rawUrl === 'string' ? new URL(rawUrl) : rawUrl
    const hostname = url.hostname.toLowerCase()
    return hostname === 'primevideo.com'
      || hostname === 'www.primevideo.com'
      || hostname.endsWith('.primevideo.com')
  }catch(e){
    return false
  }
}

function cleanPrimeTitle(title){
  if(typeof title !== 'string') return ''
  return title
    .replace(/^\s*Prime Video\s*:\s*/i, '')
    .replace(/\s*[\u2013-]\s*(?:Prime Video|Watch.*)$/i, '')
    .trim()
}

function normalizeVideoChannelId(channelId){
  if(typeof channelId !== 'string' || !channelId) return ''
  if(channelId.startsWith('name:')) return `name:${channelId.slice(5).trim().toLowerCase().replace(/\s+/g, ' ')}`
  try{
    const url = new URL(channelId)
    if(!['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)){
      return channelId
    }
    const path = url.pathname.match(/^\/(@[^/]+|channel\/[^/]+|user\/[^/]+|c\/[^/]+|browse\/UC[^/]+)/)?.[1]
    return path ? `https://www.youtube.com/${path}` : channelId
  }catch(e){
    return channelId
  }
}

function isYouTubeUrl(url){
  return url.hostname === 'youtube.com'
    || url.hostname === 'www.youtube.com'
    || url.hostname === 'm.youtube.com'
    || url.hostname === 'youtu.be'
}

function isYouTubeVideoUrl(rawUrl){
  try{
    const url = new URL(rawUrl)
    return isYouTubeUrl(url) && Boolean(getYouTubeVideoId(url))
  }catch(e){
    return false
  }
}

function getYouTubeVideoId(url){
  if(url.hostname === 'youtu.be'){
    return url.pathname.split('/').filter(Boolean)[0] || ''
  }
  if(url.pathname === '/watch') return url.searchParams.get('v') || ''
  const match = url.pathname.match(/^\/(?:shorts|embed|live|v|e)\/([^/?]+)/)
  return match ? match[1] : ''
}

function cleanYouTubeTitle(title){
  return typeof title === 'string' ? title.replace(/\s+-\s+YouTube$/, '').trim() : ''
}

function usableVideoTitle(title){
  const cleaned = cleanYouTubeTitle(title)
  return cleaned
    && !/^(?:watch|youtube|youtube video)$/i.test(cleaned)
    && !/^\d{1,2}:\d{2}(?::\d{2})?$/.test(cleaned)
    ? cleaned
    : ''
}

function fallbackTitleFromUrl(rawUrl){
  try{
    const parsed = new URL(rawUrl)
    const part = parsed.pathname.split('/').filter(Boolean).pop() || parsed.hostname
    return decodeURIComponent(part).replace(/[-_]+/g, ' ').trim() || parsed.hostname
  }catch(e){
    return rawUrl || 'Saved page'
  }
}

function upsertSavedLibraryItem(current, item){
  const links = Array.isArray(current) ? current : []
  const existingIndex = links.findIndex((link)=>link && (link.url === item.url || (item.videoId && link.videoId === item.videoId)))
  const next = links.slice()
  if(existingIndex >= 0){
    next[existingIndex] = {...next[existingIndex], ...item, id:next[existingIndex].id || item.id}
  }else{
    next.unshift(item)
  }
  return {items:next, alreadySaved:existingIndex >= 0}
}

async function saveLibraryItem(url, title, groupId=''){
  let parsedUrl
  try{
    parsedUrl = new URL(typeof url === 'string' ? url.trim() : '')
  }catch(e){
    throw new Error('This page does not have a valid URL to save')
  }
  const isLocalPdf = parsedUrl.protocol === 'file:' && isPdfUrl(parsedUrl)
  if(parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:' && !isLocalPdf){
    throw new Error('Only HTTP(S) pages and PDF files can be saved')
  }

  const item = {
    id:uid(),
    url:parsedUrl.href,
    title:(typeof title === 'string' ? title.trim() : '') || fallbackTitleFromUrl(parsedUrl.href),
    created:new Date().toISOString(),
    groupId:typeof groupId === 'string' ? groupId : '',
    kind:isPdfUrl(parsedUrl) ? 'pdf' : 'link'
  }
  const result = await chrome.storage.local.get({[LIBRARY_ITEMS_KEY]: []})
  const updated = upsertSavedLibraryItem(result[LIBRARY_ITEMS_KEY], item)
  await chrome.storage.local.set({[LIBRARY_ITEMS_KEY]:updated.items})
  return {item, alreadySaved:updated.alreadySaved}
}

function isPdfUrl(url){
  return /\.pdf$/i.test(url.pathname)
}

function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,8) }
