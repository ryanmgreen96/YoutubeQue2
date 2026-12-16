const LIBRARY_EXTENSION_NAME = 'Library'
const ERROR_FEEDBACK_TIMEOUT = 5000
let errorFeedbackTimeout

chrome.action.onClicked.addListener(()=>{
  clearSaveFeedback()
  chrome.management.getAll((extensions)=>{
    const lookupError = chrome.runtime.lastError
    if(lookupError){
      showSaveError(lookupError.message)
      return
    }
    const library = extensions.find((extension)=>extension
      && extension.type === 'extension'
      && extension.name === LIBRARY_EXTENSION_NAME
      && extension.enabled)
    if(!library){
      showSaveError('Enable the Library extension to save this tab.')
      return
    }

    chrome.runtime.sendMessage(library.id, {type:'quick-save-current-tab'}, (response)=>{
      const messageError = chrome.runtime.lastError
      if(messageError){
        showSaveError(`${messageError.message}. Reload Library if it was recently updated.`)
        return
      }
      if(!response || response.error || !response.saved){
        showSaveError(response && response.error
          ? response.error
          : 'Library did not confirm the save. Reload Library and try again.')
        return
      }
      showSavedFeedback(response.saved)
    })
  })
})

if(chrome.runtime.onInstalled){
  chrome.runtime.onInstalled.addListener(clearSaveFeedback)
}
if(chrome.runtime.onStartup){
  chrome.runtime.onStartup.addListener(clearSaveFeedback)
}

function showSavedFeedback(saved){
  if(errorFeedbackTimeout !== undefined){
    clearTimeout(errorFeedbackTimeout)
    errorFeedbackTimeout = undefined
  }
  chrome.action.setBadgeBackgroundColor({color:'#58a77d'})
  chrome.action.setBadgeText({text:'✓'})
  chrome.action.setTitle({
    title:saved.channelName ? `Saved to ${saved.channelName}` : 'Saved to Library'
  })
}

function clearSaveFeedback(){
  if(errorFeedbackTimeout !== undefined){
    clearTimeout(errorFeedbackTimeout)
    errorFeedbackTimeout = undefined
  }
  chrome.action.setBadgeText({text:''})
  chrome.action.setTitle({title:'Save current tab to Library'})
}

function showSaveError(message){
  console.error('Quick Save could not save the current tab:', message)
  chrome.action.setBadgeBackgroundColor({color:'#b34b4b'})
  chrome.action.setBadgeText({text:'!'})
  const detail = typeof message === 'string' && message.trim()
    ? message.trim()
    : 'Check that Library is installed and enabled.'
  chrome.action.setTitle({title:`Quick Save failed: ${detail}`})
  errorFeedbackTimeout = setTimeout(clearSaveFeedback, ERROR_FEEDBACK_TIMEOUT)
}
