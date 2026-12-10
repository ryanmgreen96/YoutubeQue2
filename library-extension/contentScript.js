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
