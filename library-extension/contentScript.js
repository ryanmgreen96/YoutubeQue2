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
  const channelLink = [
    'ytd-watch-metadata #owner #channel-name a',
    'ytd-watch-metadata #channel-name a',
    'ytd-video-owner-renderer #channel-name a',
    'ytd-channel-name a',
    '#owner #channel-name a',
    'ytd-watch-metadata #owner a[href]',
    'ytd-video-owner-renderer a[href]',
    '#owner a[href]'
  ].map((selector)=>document.querySelector(selector)).find((candidate)=>{
    if(!candidate) return false
    try{
      return isYouTubeChannelUrl(new URL(candidate.href || candidate.getAttribute('href'), location.origin))
    }catch(e){
      return false
    }
  })
  let channelName = channelLink?.textContent?.trim()
    || channelLink?.getAttribute('title')?.trim()
    || channelLink?.getAttribute('aria-label')?.trim()
    || document.querySelector('ytd-watch-metadata #channel-name #text')?.textContent?.trim()
    || document.querySelector('yt-formatted-string#text.ytd-channel-name')?.textContent?.trim()
    || ''
  const channelHref = channelLink?.getAttribute('href') || channelLink?.href || ''
  const channelUrl = channelHref ? getYouTubeChannelUrl(channelHref) : ''
  if(!channelName && channelUrl){
    channelName = new URL(channelUrl).pathname.split('/').pop() || 'YouTube channel'
  }
  sendResponse({title, channelName, channelUrl})
  return true
})

function getYouTubeVideoLinkMetadata(targetUrl){
  let target
  try{
    target = new URL(targetUrl)
  }catch(e){
    return {}
  }
  const targetVideoId = getYouTubeVideoId(target)
  if(!targetVideoId) return {}
  const links = Array.from(document.querySelectorAll('a[href]')).filter((candidate)=>{
    try{
      return getYouTubeVideoId(new URL(candidate.href || candidate.getAttribute('href'), location.origin)) === targetVideoId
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

  const renderer = getYouTubeVideoCard(link, targetVideoId)
  const titleNode = renderer && [
    'a.yt-lockup-metadata-view-model__title-link',
    '.yt-lockup-metadata-view-model__title',
    'h3 a[href]',
    'h3',
    '#video-title',
    'a#video-title-link',
    'yt-formatted-string#video-title',
    'yt-lockup-metadata-view-model h3'
  ].map((selector)=>renderer.querySelector(selector)).find(Boolean)
  const title = [
    titleNode?.textContent,
    titleNode?.getAttribute('title'),
    titleNode?.getAttribute('aria-label'),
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
        return isYouTubeChannelUrl(new URL(candidate.href || candidate.getAttribute('href'), location.origin))
      }catch(e){
        return false
      }
    })
    : []
  const channelLink = channelLinks.find((candidate)=>{
    return [candidate.textContent, candidate.getAttribute('title'), candidate.getAttribute('aria-label')]
      .some((value)=>typeof value === 'string' && value.trim())
  }) || channelLinks[0]
  let channelName = [
    channelLink?.textContent,
    channelLink?.getAttribute('title'),
    channelLink?.getAttribute('aria-label'),
    renderer?.querySelector('#channel-name #text')?.textContent,
    renderer?.querySelector('ytd-channel-name #text')?.textContent,
    renderer?.querySelector('#byline-container #text')?.textContent,
    renderer?.querySelector('.yt-content-metadata-view-model__metadata-row')?.textContent
  ].map(cleanYouTubeChannelName).find(Boolean) || ''
  const channelUrl = channelLink
    ? getYouTubeChannelUrl(channelLink.getAttribute('href') || channelLink.href)
    : ''
  if(!channelName && channelUrl){
    channelName = new URL(channelUrl).pathname.split('/').pop() || 'YouTube channel'
  }
  return {title, channelName, channelUrl}
}

function getYouTubeVideoId(url){
  if(!['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be'].includes(url.hostname)) return ''
  if(url.hostname === 'youtu.be'){
    return url.pathname.split('/').filter(Boolean)[0] || ''
  }
  if(url.pathname === '/watch') return url.searchParams.get('v') || ''
  const match = url.pathname.match(/^\/(?:shorts|embed|live|v|e)\/([^/?]+)/)
  return match ? match[1] : ''
}

function getYouTubeVideoCard(link, videoId){
  const rendererSelector = [
    'ytd-rich-item-renderer',
    'ytd-compact-video-renderer',
    'ytd-video-renderer',
    'ytd-rich-grid-media',
    'ytd-rich-grid-slim-media',
    'ytd-playlist-video-renderer',
    'ytd-grid-video-renderer',
    'yt-lockup-view-model',
    'ytm-shorts-lockup-view-model',
    'ytd-reel-item-renderer'
  ].join(', ')
  const knownRenderer = link.closest(rendererSelector)
  let current = knownRenderer || link.parentElement
  let fallback = knownRenderer
  for(let depth = 0; current && depth < 8; depth += 1){
    const anchors = Array.from(current.querySelectorAll('a[href]'))
    const videoIds = anchors.map((anchor)=>{
      try{
        return getYouTubeVideoId(new URL(anchor.href || anchor.getAttribute('href'), location.origin))
      }catch(e){
        return ''
      }
    }).filter(Boolean)
    const hasTargetVideo = videoIds.includes(videoId)
    const hasOtherVideo = videoIds.some((candidate)=>candidate !== videoId)
    if(hasTargetVideo && !fallback) fallback = current
    if(hasTargetVideo && (!hasOtherVideo || current === knownRenderer)){
      const channelLink = anchors.find((anchor)=>{
        try{
          return isYouTubeChannelUrl(new URL(anchor.href || anchor.getAttribute('href'), location.origin))
        }catch(e){
          return false
        }
      })
      if(channelLink) return current
    }
    if(hasOtherVideo){
      break
    }
    current = current.parentElement
  }
  return fallback
}

function cleanYouTubeChannelName(value){
  if(typeof value !== 'string') return ''
  const name = value.trim()
    .split(/\s*[·•]\s*/)[0]
    .replace(/\s+\d[\d,.]*\s*(?:[KMB])?\s*(?:views?|subscribers?|videos?)$/i, '')
    .trim()
  return name
    && !/^@?[\d,.\s]+$/.test(name)
    && !/^(?:views?|subscribers?|videos?|youtube)$/i.test(name)
    ? name
    : ''
}

function isYouTubeChannelUrl(url){
  return ['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(url.hostname)
    && /^(?:\/@[^/]+|\/channel\/[^/]+|\/user\/[^/]+|\/c\/[^/]+|\/browse\/UC[^/]+)/.test(url.pathname)
}

function getYouTubeChannelUrl(rawUrl){
  try{
    const url = new URL(rawUrl, location.origin)
    if(!isYouTubeChannelUrl(url)) return ''
    const path = url.pathname.match(/^\/(@[^/]+|channel\/[^/]+|user\/[^/]+|c\/[^/]+|browse\/UC[^/]+)/)?.[1]
    return path ? `https://www.youtube.com/${path}` : ''
  }catch(e){
    return ''
  }
}

function isUsableYouTubeTitle(title){
  return typeof title === 'string'
    && Boolean(title.trim())
    && !/^(?:watch|youtube|youtube video)$/i.test(title.trim())
    && !/^\d{1,2}:\d{2}(?::\d{2})?$/.test(title.trim())
}
