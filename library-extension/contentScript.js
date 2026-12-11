chrome.runtime.onMessage.addListener((message, sender, sendResponse)=>{
  if(!message) return

  if(message.type === 'get-library-link-title'){
    const targetUrl = typeof message.url === 'string' ? message.url : ''
    const anchor = Array.from(document.querySelectorAll('a[href]')).find((candidate)=>{
      try{
        return new URL(candidate.href).href === targetUrl
      }catch(e){
        return false
      }
    })
    const title = anchor
      ? (anchor.getAttribute('title') || anchor.getAttribute('aria-label') || anchor.textContent || '').trim()
      : ''
    sendResponse({title})
    return true
  }

  if(message.type === 'get-youtube-video-link-metadata'){
    sendResponse(getYouTubeVideoLinkMetadata(typeof message.url === 'string' ? message.url : ''))
    return true
  }

  if(message.type !== 'get-youtube-video-metadata') return

  const titleCandidates = [
    document.querySelector('h1.ytd-watch-metadata yt-formatted-string')?.textContent,
    document.querySelector('meta[property="og:title"]')?.content,
    document.querySelector('meta[name="title"]')?.content,
    document.title
  ]
  const title = titleCandidates
    .map((candidate)=>typeof candidate === 'string' ? candidate.replace(/\s+-\s+YouTube$/, '').trim() : '')
    .find((candidate)=>candidate && !/^(?:watch|youtube|youtube video)$/i.test(candidate)) || ''
  const channelLink = document.querySelector('ytd-watch-metadata #channel-name a')
    || document.querySelector('ytd-channel-name a')
  const channelName = channelLink?.textContent?.trim()
    || document.querySelector('ytd-watch-metadata #channel-name #text')?.textContent?.trim()
    || ''
  const channelHref = channelLink?.getAttribute('href') || ''
  let channelUrl = ''
  try{
    channelUrl = channelHref ? new URL(channelHref, location.origin).href : ''
  }catch(e){
    channelUrl = ''
  }
  sendResponse({title, channelName, channelUrl})
  return true
})

function getYouTubeVideoLinkMetadata(targetUrl){
  let target
  try{
    target = new URL(targetUrl).href
  }catch(e){
    return {}
  }
  const links = Array.from(document.querySelectorAll('a[href]')).filter((candidate)=>{
    try{
      return new URL(candidate.href).href === target
    }catch(e){
      return false
    }
  })
  const link = links.find((candidate)=>candidate.id === 'video-title-link' || candidate.id === 'video-title')
    || links.find((candidate)=>[
      candidate.getAttribute('title'),
      candidate.getAttribute('aria-label'),
      candidate.querySelector('#video-title')?.textContent,
      candidate.textContent
    ].some(isUsableYouTubeTitle))
    || links[0]
  if(!link) return {}

  const renderer = link.closest(
    'ytd-rich-item-renderer, ytd-compact-video-renderer, ytd-video-renderer, ytd-rich-grid-media, ytd-playlist-video-renderer, yt-lockup-view-model'
  )
  const titleNode = renderer?.querySelector('#video-title')
  const title = [
    titleNode?.textContent,
    titleNode?.getAttribute('title'),
    link.getAttribute('title'),
    link.getAttribute('aria-label'),
    link.querySelector('#video-title')?.textContent,
    link.querySelector('img')?.getAttribute('alt'),
    link.textContent
  ].map((candidate)=>typeof candidate === 'string' ? candidate.trim() : '')
    .find(isUsableYouTubeTitle) || ''
  const channelLinks = renderer
    ? Array.from(renderer.querySelectorAll('a[href]')).filter((candidate)=>{
      try{
        const path = new URL(candidate.href, location.origin).pathname
        return /^\/(?:@[^/]+|channel\/[^/]+|user\/[^/]+|c\/[^/]+)/.test(path)
      }catch(e){
        return false
      }
    })
    : []
  const channelLink = channelLinks.find((candidate)=>{
    return [candidate.textContent, candidate.getAttribute('title'), candidate.getAttribute('aria-label')]
      .some((value)=>typeof value === 'string' && value.trim())
  }) || channelLinks[0]
  const channelName = [
    channelLink?.textContent,
    channelLink?.getAttribute('title'),
    channelLink?.getAttribute('aria-label'),
    renderer?.querySelector('#channel-name #text')?.textContent,
    renderer?.querySelector('ytd-channel-name #text')?.textContent,
    renderer?.querySelector('#byline-container #text')?.textContent
  ].map((candidate)=>typeof candidate === 'string' ? candidate.trim() : '')
    .find((candidate)=>candidate && !/^@?[\d,.\s]+$/.test(candidate)) || ''
  let channelUrl = ''
  try{
    channelUrl = channelLink ? new URL(channelLink.getAttribute('href'), location.origin).href : ''
  }catch(e){
    channelUrl = ''
  }
  return {title, channelName, channelUrl}
}

function isUsableYouTubeTitle(title){
  return typeof title === 'string'
    && Boolean(title.trim())
    && !/^(?:watch|youtube|youtube video)$/i.test(title.trim())
    && !/^\d{1,2}:\d{2}(?::\d{2})?$/.test(title.trim())
}
