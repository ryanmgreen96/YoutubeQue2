const LIBRARY_EXTENSION_NAME = 'Library'

chrome.action.onClicked.addListener(()=>{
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
        showSaveError(messageError.message)
        return
      }
      if(!response || response.error || !response.saved){
        showSaveError(response && response.error ? response.error : 'Library did not confirm the save.')
        return
      }
      showSavedFeedback(response.saved)
    })
  })
})

function showSavedFeedback(saved){
  chrome.action.setBadgeBackgroundColor({color:'#58a77d'})
  chrome.action.setBadgeText({text:'✓'})
  chrome.action.setTitle({
    title:saved.channelName ? `Saved to ${saved.channelName}` : 'Saved to Library'
  })
}

function showSaveError(message){
  console.error('Quick Save could not save the current tab:', message)
  chrome.action.setBadgeBackgroundColor({color:'#b34b4b'})
  chrome.action.setBadgeText({text:'!'})
  chrome.action.setTitle({title:'Quick Save failed; check that Library is enabled'})
}
