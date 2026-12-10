const LIBRARY_ITEMS_KEY = 'ytLibraryItems_v1'
const LIBRARY_GROUPS_KEY = 'ytLibraryGroups_v1'
const VIDEO_ITEMS_KEY = 'ytLibraryVideos_v1'
const VIDEO_CHANNELS_KEY = 'ytVideoChannels_v1'
const IGNORED_CHANNELS_KEY = 'ytIgnoredVideoChannels_v1'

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
chrome.storage.onChanged.addListener((changes, area)=>{
  if(area === 'local' && changes[LIBRARY_GROUPS_KEY]){
    rebuildContextMenus()
  }
})

function rebuildContextMenus(){
  chrome.contextMenus.removeAll(()=>{
    chrome.contextMenus.create({
      id:'save-to-library',
      title:'Save to Book',
      contexts:['page','link']
    })
    chrome.contextMenus.create({
      id:'save-to-video-library',
      title:'Save video to Library',
      contexts:['page','video','link'],
      documentUrlPatterns:['*://youtube.com/*','*://www.youtube.com/*','*://youtu.be/*']
    })
    chrome.storage.local.get({[LIBRARY_GROUPS_KEY]: []}, (result)=>{
      const groups = Array.isArray(result[LIBRARY_GROUPS_KEY]) ? result[LIBRARY_GROUPS_KEY] : []
      if(groups.length){
        chrome.contextMenus.create({
          id:'save-to-library-groups',
          title:'Save to Book in group',
          contexts:['page','link']
        })
      }
      groups.forEach((group)=>{
        if(!group || typeof group.id !== 'string' || typeof group.name !== 'string') return
        chrome.contextMenus.create({
          id:`save-library-group:${group.id}`,
          parentId:'save-to-library-groups',
          title:`Save to ${group.name}`,
          contexts:['page','link']
        })
      })
    })
  })
}

chrome.contextMenus.onClicked.addListener((info, tab)=>{
  if(info.menuItemId === 'save-to-video-library'){
    const save = info.linkUrl
      ? saveLinkedVideo(tab, info.linkUrl, info)
      : saveCurrentVideo(tab)
    save.catch((error)=>console.error('Could not save video to Library', error))
    return
  }

  const groupId = typeof info.menuItemId === 'string' && info.menuItemId.indexOf('save-library-group:') === 0
    ? info.menuItemId.slice('save-library-group:'.length)
    : ''
  if(info.menuItemId !== 'save-to-library' && !groupId) return

  const targetUrl = info.linkUrl || info.pageUrl || (tab && tab.url) || ''
  if(isYouTubeVideoUrl(targetUrl)){
    const save = info.linkUrl
      ? saveLinkedVideo(tab, targetUrl, info)
      : saveCurrentVideo(tab)
    save.catch((error)=>console.error('Could not save video to Library', error))
    return
  }

  const url = targetUrl
  getLibraryItemTitle(info, tab, url).then((title)=>saveLibraryItem(url, title, groupId)).catch((error)=>{
    console.error('Could not save item to Book', error)
  })
})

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

async function saveYouTubeVideo(rawUrl, metadata, fallbackTitle=''){
  const parsedUrl = new URL(rawUrl)
  const videoId = getYouTubeVideoId(parsedUrl)
  if(!videoId){
    throw new Error('This YouTube page does not contain a video')
  }

  const result = await chrome.storage.local.get({
    [VIDEO_ITEMS_KEY]: [],
    [VIDEO_CHANNELS_KEY]: [],
    [IGNORED_CHANNELS_KEY]: []
  })
  const videos = Array.isArray(result[VIDEO_ITEMS_KEY]) ? result[VIDEO_ITEMS_KEY] : []
  const channels = Array.isArray(result[VIDEO_CHANNELS_KEY]) ? result[VIDEO_CHANNELS_KEY] : []
  const ignoredChannelIds = Array.isArray(result[IGNORED_CHANNELS_KEY]) ? result[IGNORED_CHANNELS_KEY] : []
  const channelUrl = metadata.channelUrl || ''
  const channelId = channelUrl ? channelUrl.replace(/\/+$/, '') : ''
  const ignored = channelId && ignoredChannelIds.includes(channelId)
  const item = {
    id:uid(),
    videoId,
    url:`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`,
    title:usableVideoTitle(metadata.title) || usableVideoTitle(fallbackTitle) || `YouTube video ${videoId}`,
    created:new Date().toISOString(),
    channelId:ignored ? 'uncategorized' : (channelId || 'uncategorized'),
    channelName:metadata.channelName || '',
    channelUrl,
    sourceChannelId:channelId
  }
  const updatedVideos = upsertSavedLibraryItem(videos, item)
  const updatedChannels = channels.slice()
  if(channelId && !ignored && !updatedChannels.some((channel)=>channel && channel.id === channelId)){
    updatedChannels.push({id:channelId, name:item.channelName || 'YouTube channel', url:channelUrl, kind:'channel'})
  }
  await chrome.storage.local.set({
    [VIDEO_ITEMS_KEY]:updatedVideos.items,
    [VIDEO_CHANNELS_KEY]:updatedChannels
  })
}

function getVideoMetadata(tab){
  if(typeof tab.id !== 'number'){
    return Promise.resolve({})
  }
  return requestPageMessage(tab, {type:'get-youtube-video-metadata'}).catch((error)=>{
    console.warn('Could not read YouTube video metadata', error)
    return {}
  })
}

function getLinkedVideoMetadata(tab, url){
  return requestPageMessage(tab, {type:'get-youtube-video-link-metadata', url}).catch((error)=>{
    console.warn('Could not read YouTube sidebar video metadata', error)
    return {}
  })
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

function isYouTubeUrl(url){
  return url.hostname === 'youtube.com' || url.hostname === 'www.youtube.com' || url.hostname === 'youtu.be'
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
  if(url.pathname === '/watch'){
    return url.searchParams.get('v') || ''
  }
  const match = url.pathname.match(/^\/(?:shorts|embed)\/([^/?]+)/)
  return match ? match[1] : ''
}

function cleanYouTubeTitle(title){
  return typeof title === 'string' ? title.replace(/\s+-\s+YouTube$/, '').trim() : ''
}

function usableVideoTitle(title){
  const cleaned = cleanYouTubeTitle(title)
  return cleaned && !/^(?:watch|youtube|youtube video)$/i.test(cleaned) ? cleaned : ''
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
