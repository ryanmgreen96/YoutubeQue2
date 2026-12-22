const APP_KEY = 'ytQueueItems_v1'
const PAGE_KEY = 'ytQueuePages_v1'
const PAGE_TABS_KEY = 'ytPageTabs_v1'
const ACTIVE_TAB_KEY = 'ytActiveTabs_v1'
const CREATE_PAGES_KEY = 'ytCreatePages_v1'
const PAGE_TITLE_FILTERS_KEY = 'ytPageTitleFilters_v1'
const SAVED_LINKS_APP_KEY = 'ytSavedVideos_v1'
const HEADER_LINKS_KEY = 'ytHeaderLinks_v1'
const TOPBAR_ROWS_KEY = 'ytTopbarRows_v1'
const TOPBAR_ACTIVE_ROW_KEY = 'ytTopbarActiveRow_v1'
const TOPBAR_LINK_COPY_KEY = 'ytTopbarLinkCopy_v1'
const THEME_INDEX_KEY = 'ytThemeIndex_v1'
const SCROLL_POSITIONS_KEY = 'ytScrollPositions_v1'
const LAST_VIEWED_KEY = 'ytLastViewedItem_v1'
const CURRENT_PAGE_KEY = 'ytCurrentPage_v1'
const RANDOM_PLAYLISTS_KEY = 'ytRandomPlaylists_v1'
const MUSIC_QUEUE_KEY = 'ytMusicQueue_v1'
const MUSIC_QUEUE_FULL_ITEMS_KEY = 'ytMusicQueueFullItems_v1'
const NOTEBOOK_TEXT_KEY = 'ytNotebookText_v1'
const NOTEBOOK_SCROLL_KEY = 'ytNotebookScroll_v1'
const NOTEBOOK_CURSOR_KEY = 'ytNotebookCursor_v1'
const SAVED_SHELVES_KEY = 'ytSavedShelves_v1'
const HOME_OLD_HIDDEN_KEY = 'ytHomeOldHidden_v1'
const SAVED_PAGES_KEY = 'ytSavedPages_v1'
const TAB_CHRONO_SORT_KEY = 'ytTabChronoSort_v1'
const TAB_THUMBNAILS_HIDDEN_KEY = 'ytTabThumbnailsHidden_v1'
const GYM_CHANNELS_KEY = 'ytGymChannels_v1'
const GYM_OLD_HIDDEN_KEY = 'ytGymOldHidden_v1'
const JOURNAL_DATA_KEY = 'ytJournalData_v1'
const QUICK_JOURNAL_PAGES_KEY = 'ytQuickJournalPages_v1'
const QUICK_JOURNAL_ACTIVE_PAGE_KEY = 'ytQuickJournalActivePage_v1'
const JOURNAL_CASH_REVERSED_KEY = 'ytJournalCashReversed_v1'
const CARBS_DATA_KEY = 'ytCarbsData_v1'
const AUDIO_ITEMS_KEY = 'ytAudioItems_v1'
const LIBRARY_PAGE_ID = 'library'
const LIBRARY_PAGE_TITLE = 'Library'
const GYM_PAGE_ID = 'gym'
const GYM_PAGE_TITLE = 'Gym'
const JOURNAL_PAGE_ID = 'journal'
const JOURNAL_PAGE_TITLE = 'Journal'
const FINANCES_PAGE_ID = 'finances'
const FINANCES_PAGE_TITLE = 'Finances'
const CARBS_PAGE_ID = 'carbs'
const CARBS_PAGE_TITLE = 'Carbs'
const MUSIC_PAGE_ID = 'music'
const MUSIC_PAGE_TITLE = 'Music'
const AUDIO_PAGE_ID = 'audio'
const AUDIO_PAGE_TITLE = 'Audio'
const PDF_BOOKMARKS_KEY = 'ytPdfBookmarks_v1'
const PDF_SOURCE_KEY = 'ytPdfSource_v1'
const PDF_PAGE_ID = 'pdf'
const AUDIO_FILES_API_URL = 'https://api.github.com/repos/ryanmgreen96/YoutubeQue2/contents/audio?ref=main'
const FEATURE_SHORTCUTS_KEY = 'ytFeatureShortcuts_v1'
const FEATURE_SHORTCUTS = [
  {id:'library', title:LIBRARY_PAGE_TITLE, glyph:'📚', pageId:LIBRARY_PAGE_ID},
  {id:'gym', title:GYM_PAGE_TITLE, glyph:'🏋️', pageId:GYM_PAGE_ID},
  {id:'finances', title:FINANCES_PAGE_TITLE, glyph:'$', pageId:FINANCES_PAGE_ID},
  {id:'carbs', title:CARBS_PAGE_TITLE, glyph:'🍞', pageId:CARBS_PAGE_ID},
  {id:'music', title:MUSIC_PAGE_TITLE, glyph:'♫', pageId:MUSIC_PAGE_ID},
  {id:'audio', title:AUDIO_PAGE_TITLE, glyph:'✚', pageId:AUDIO_PAGE_ID},
  {id:'pdf', title:'PDF Reader', glyph:'📄', pageId:PDF_PAGE_ID}
]
function isPdfErrorText(value){
  return typeof value==='string' && /^(?:the pdf could not be loaded|missing pdf)\b/i.test(value.trim())
}
const JOURNAL_TABS = [
  {id:'food', title:'Food'},
  {id:'cash', title:'Cash'},
  {id:'training', title:'Training'},
  {id:'finances', title:'Finances'}
]
const FINANCE_PAYDAY_ANCHOR = '2026-11-12'
const FINANCE_FIRST_MONTH = '2026-11-01'
const FINANCE_STARTING_BALANCE = 2500
const FINANCE_HOURLY_RATE = 17
const FINANCE_STAT_HOURS = 4
const FINANCE_EXPENSE_CATEGORIES = [
  {id:'misc', label:'Misc', color:'red'},
  {id:'living', label:'Living', color:'black'},
  {id:'grocery', label:'Grocery', color:'green'},
  {id:'amazon', label:'Amazon', color:'yellow'}
]
const CARBS_POINT_PX = 34
const CARBS_BASE_PX = 62
const CARBS_DEFAULT_TARGET = 18
const CARBS_SCHEDULE_START_HOUR = 10
const CARBS_SCHEDULE_END_HOUR = 22
function formatCarbsHour(hour){
  if(hour === 12) return '12p'
  if(hour > 12) return `${hour - 12}p`
  return `${hour}a`
}
const CARBS_COLORS = [
  {id:'red', label:'Red', group:'produce', hex:'#d9534f'},
  {id:'yellow', label:'Yellow', group:'produce', hex:'#e0c341'},
  {id:'orange', label:'Orange', group:'produce', hex:'#e08a3c'},
  {id:'brown', label:'Brown', group:'starch', hex:'#8b5e34'},
  {id:'green', label:'Green', group:'starch', hex:'#4a7c3f'},
  {id:'lightgreen', label:'Light Green', group:'starch', hex:'#8bc34a'}
]
function carbsColorInfo(colorId){ return CARBS_COLORS.find((c)=>c.id===colorId) || CARBS_COLORS[0] }
const sections = document.getElementById('sections')
const leftNavEl = document.getElementById('left-nav')
const mobileNavBackBtn = document.getElementById('mobile-nav-back-btn')
const addPageBtn = document.getElementById('add-page-btn')
const deletePageItemsBtn = document.getElementById('delete-page-items-btn')
const addLinkBtn = document.getElementById('add-link-btn')
const savedPagesBtn = document.getElementById('saved-pages-btn')
const savedLinksEl = document.getElementById('saved-links')
const journalSidebarEl = document.getElementById('journal-sidebar')
const topbarRolesEl = document.getElementById('topbar-roles')
const topbarLinksEl = document.getElementById('topbar-links')
const themeSwitcherEl = document.getElementById('theme-switcher')
const template = document.getElementById('item-template')
const holdDialogEl = document.getElementById('hold-action-dialog')
const holdDialogBackdropEl = holdDialogEl ? holdDialogEl.querySelector('.hold-dialog-backdrop') : null
const holdDialogTitleEl = document.getElementById('hold-dialog-title')
const noteToggleBtn = document.getElementById('note-toggle-btn')
const journalToggleBtn = document.getElementById('journal-toggle-btn')
const shelfAddBtn = document.getElementById('shelf-add-btn')
const notePanelEl = document.getElementById('note-panel')
const noteCloseBtn = document.getElementById('note-close-btn')
const noteTextareaEl = document.getElementById('note-textarea')
const pdfSourceFormEl = document.getElementById('pdf-source-form')
const pdfSourceInputEl = document.getElementById('pdf-source-input')
const pdfFileInputEl = document.getElementById('pdf-file-input')
const pdfPreviousBtn = document.getElementById('pdf-previous-btn')
const pdfNextBtn = document.getElementById('pdf-next-btn')
const pdfPageInputEl = document.getElementById('pdf-page-input')
const pdfPageCountEl = document.getElementById('pdf-page-count')
const pdfZoomOutBtn = document.getElementById('pdf-zoom-out-btn')
const pdfZoomInBtn = document.getElementById('pdf-zoom-in-btn')
const pdfZoomLabelEl = document.getElementById('pdf-zoom-label')
const pdfAddBookmarkBtn = document.getElementById('pdf-add-bookmark-btn')
const pdfBookmarkNoteEl = document.getElementById('pdf-bookmark-note')
const pdfBookmarksListEl = document.getElementById('pdf-bookmarks-list')
const pdfStatusEl = document.getElementById('pdf-status')
const pdfCanvasEl = document.getElementById('pdf-canvas')
const gymNoteDialogEl = document.getElementById('gym-note-dialog')
const gymNoteTextareaEl = document.getElementById('gym-note-textarea')
const gymNoteSaveBtn = document.getElementById('gym-note-save-btn')
const gymNoteCancelBtn = document.getElementById('gym-note-cancel-btn')
const holdLinkEditorEl = document.getElementById('hold-link-editor')
const holdLinkTitleInputEl = document.getElementById('hold-link-title-input')
const holdLinkUrlInputEl = document.getElementById('hold-link-url-input')
const holdPageRandomEditorEl = document.getElementById('hold-page-random-editor')
const holdPageRandomUrlInputEl = document.getElementById('hold-page-random-url-input')
const holdPageRangeStartInputEl = document.getElementById('hold-page-range-start-input')
const holdPageRangeEndInputEl = document.getElementById('hold-page-range-end-input')
const holdPageReverseCheckboxEl = document.getElementById('hold-page-reverse-checkbox')
const holdPageRandomOrderCheckboxEl = document.getElementById('hold-page-random-order-checkbox')
const holdRandomRowEl = document.getElementById('hold-random-row')
const holdRandomCheckboxEl = document.getElementById('hold-random-checkbox')
const holdEditBtn = document.getElementById('hold-edit-btn')
const holdMoveUpBtn = document.getElementById('hold-move-up-btn')
const holdMoveDownBtn = document.getElementById('hold-move-down-btn')
const holdDeleteBtn = document.getElementById('hold-delete-btn')
const holdExitBtn = document.getElementById('hold-exit-btn')
const carbItemDialogEl = document.getElementById('carb-item-dialog')
const carbColorPickerEl = document.getElementById('carb-color-picker')
const carbValueRowsEl = document.getElementById('carb-value-rows')
const carbItemSaveBtn = document.getElementById('carb-item-save-btn')
const carbItemCancelBtn = document.getElementById('carb-item-cancel-btn')
const musicItemDialogEl = document.getElementById('music-item-dialog')
const musicStartTimeInputEl = document.getElementById('music-start-time-input')
const musicZonesListEl = document.getElementById('music-zones-list')
const musicZoneAddBtn = document.getElementById('music-zone-add-btn')
const musicFavoriteCheckboxEl = document.getElementById('music-favorite-checkbox')
const musicItemSaveBtn = document.getElementById('music-item-save-btn')
const musicItemCancelBtn = document.getElementById('music-item-cancel-btn')
const musicPlayerOverlayEl = document.getElementById('music-player-overlay')
const musicPlayerFrameEl = document.getElementById('music-player-frame')
const musicPlayerTitleEl = document.getElementById('music-player-title')
const musicPlayerCloseBtn = document.getElementById('music-player-close-btn')
const musicPlayerFavoriteBtn = document.getElementById('music-player-favorite-btn')
const musicPlayerTimeInputEl = document.getElementById('music-player-time-input')
const musicPlayerStartBtn = document.getElementById('music-player-start-btn')
const musicQueuePreviewEl = document.getElementById('music-queue-preview')
const musicQueueItemsEl = document.getElementById('music-queue-items')
const musicQueueStatusEl = document.getElementById('music-queue-status')
const musicQueuePlayBtn = document.getElementById('music-queue-play-btn')
const musicQueueStartFirstBtn = document.getElementById('music-queue-start-first-btn')
const audioScriptOverlayEl = document.getElementById('audio-script-overlay')
const audioScriptTitleEl = document.getElementById('audio-script-title')
const audioItemTitleInputEl = document.getElementById('audio-item-title-input')
const audioItemFileSelectEl = document.getElementById('audio-item-file-select')
const audioScriptEditorEl = document.getElementById('audio-script-editor')
const audioScriptSaveBtn = document.getElementById('audio-script-save-btn')
const audioScriptCloseBtn = document.getElementById('audio-script-close-btn')
const audioScriptCancelBtn = document.getElementById('audio-script-cancel-btn')
const createDialogEl = document.getElementById('create-dialog')
const createDialogTitleEl = document.getElementById('create-dialog-title')
const createDialogContentEl = document.getElementById('create-dialog-content')
const createDialogActionsEl = document.getElementById('create-dialog-actions')
const createDialogCloseBtn = document.getElementById('create-dialog-close')
const audioPlayer = new Audio()
audioPlayer.controls = true
audioPlayer.preload = 'none'
audioPlayer.className = 'audio-player'

let audioItems = loadAudioItems()
let availableAudioFiles = []
let audioFilesLoaded = false
let audioFilesLoading = false
let audioFilesError = ''
let audioItemFormOpen = false
let activeAudioItemId = ''
let audioScriptItemId = ''
let audioItemRightPress = null
let suppressAudioMusicContextMenuUntil = 0
let gymChannels = loadGymChannels()
let gymOldHidden = loadGymOldHidden()
let gymNoteItemId = null
let musicDialogItemId = null
let musicPlayerItemId = null
let musicQueueMode = false
let musicQueueIds = loadMusicQueue()
let musicQueueFullItemIds = loadMusicQueueFullItemIds()
let musicQueuePlaybackItems = []
let musicQueuePlaybackIndex = -1
let musicQueueCurrentItemId = null
let musicQueueAwaitingStartIndex = false
let musicQueueUsingIframeFallback = false
let musicQueuePlayerPreparing = false
let musicQueuePreparationVersion = 0
let musicYouTubePlayer = null
let musicYouTubePlayerReady = false
let musicYouTubeApiPromise = null
let musicYouTubePlayerCreatePromise = null
let musicZonePlayback = null
let musicZonePlaybackTimer = null
const musicDurationLookups = new Set()
const musicDurationPending = new Set()
const musicFavoriteModeTabs = new Set()
const musicPriorityFavoriteModeTabs = new Set()
let musicTabReorderMode = false
let items = load()
let pages = loadPages()
let createPages = loadCreatePages()
let currentCreatePageId = createPages.length ? createPages[0].id : ''
let createMode = false
let pageTabs = loadPageTabs()
let activeTabs = loadActiveTabs()
let pageTitleFilters = loadPageTitleFilters()
let savedLinks = loadSavedLinks()
let savedShelves = loadSavedShelves()
let savedPageIds = loadSavedPageIds()
let savedPagesPanelOpen = false
let savedPagesAssignMode = false
let activeShelfAssignId = ''
let homeOldHidden = loadHomeOldHidden()
let headerLinks = loadHeaderLinks()
let topbarRows = loadTopbarRows()
let activeTopbarRowId = loadTopbarActiveRowId()
let secondaryTopbarRowIndex = 1
let topbarLinkCopy = loadTopbarLinkCopy()
let topbarSelectedLinkId = null
let topbarManageOpen = false
const topbarHoldState = {timer: null, linkId: '', rowId: '', startX: 0, startY: 0, suppressClickLinkId: '', suppressClickUntil: 0}
let featureShortcuts = loadFeatureShortcuts()
let featureShortcutEditId = ''
let pdfModeOpen = false
let pdfDocument = null
let pdfCurrentPage = 1
let pdfScale = 1
let pdfDocumentIdentity = ''
let pdfRenderTask = null
let pdfRenderVersion = 0
let pdfLoadVersion = 0
let pdfBookmarks = loadPdfBookmarks()
let pdfSavedSource = localStorage.getItem(PDF_SOURCE_KEY) || ''
if(isPdfErrorText(pdfSavedSource)){
  console.warn('Discarding an error message that was saved as the PDF source')
  localStorage.removeItem(PDF_SOURCE_KEY)
  pdfSavedSource = ''
}
let currentPageId = loadCurrentPageId()
let editMode = false
let deleteMode = false
let pageDeleteMode = false
let gymDeleteMode = false
let selectedItemIds = new Set()
let rangeFlagStartId = null
let rangeFlagEndId = null
let holdDialogState = null
let titleFilterOverlayPageId = null
let dividerInsertMode = false
let activeThemeIndex = 0
let activeTimerHandle = null
let activeTimerEndsAt = 0
let activeTimerLabel = ''
let swRegistration = null
let scrollPositions = loadScrollPositions()
let lastViewedItems = loadLastViewedItems()
let randomPlaylistSlots = loadRandomPlaylistSlots()
let tabChronoSort = loadTabChronoSort()
let tabThumbnailsHidden = loadTabThumbnailsHidden()
const chronoEnrichmentInFlight = new Set()

const THEMES = [
  {
    name: 'Baby Blue',
    bg: '#1a2d3a',
    card: '#233a4c',
    text: '#edf7ff',
    textSoft: '#bfd7ea',
    accent: '#e4b864'
  },
  {
    name: 'Warm Yellow',
    bg: '#2c2619',
    card: '#3a3121',
    text: '#fff4d8',
    textSoft: '#d9c59d',
    accent: '#d7a94d'
  },
  {
    name: 'Peach Red',
    bg: '#352220',
    card: '#472b28',
    text: '#fff1ee',
    textSoft: '#e7c2b9',
    accent: '#d07b67'
  },
  {
    name: 'Warm Green',
    bg: '#1f2a22',
    card: '#2a3930',
    text: '#edf8ee',
    textSoft: '#cfe0d0',
    accent: '#cfab68'
  },
  {
    name: 'Soft Blue',
    bg: '#1a2c38',
    card: '#233d4d',
    text: '#edf7ff',
    textSoft: '#c5dbeb',
    accent: '#d19d60'
  },
  {
    name: 'Warm Coral',
    bg: '#2d212b',
    card: '#402b35',
    text: '#fff1f5',
    textSoft: '#e9c7d2',
    accent: '#d48a6d'
  }
]

function save(){ localStorage.setItem(APP_KEY, JSON.stringify(items)) }
function load(){
  try{
    const parsed = JSON.parse(localStorage.getItem(APP_KEY)||'[]')
    if(!Array.isArray(parsed)) return []
    return parsed.map((item)=>{
      if(itemMatchesGymChannel(item) && normalizePageId(item.pageId || 'home')==='home'){
        return {...item, pageId: GYM_PAGE_ID, tabId: 'default'}
      }
      return item
    })
  }catch(e){ return[] }
}
function loadThemeIndex(){
  const parsed = Number(localStorage.getItem(THEME_INDEX_KEY) || '0')
  if(!Number.isInteger(parsed) || parsed < 0) return 0
  return parsed % THEMES.length
}
function saveThemeIndex(){ localStorage.setItem(THEME_INDEX_KEY, String(activeThemeIndex)) }
function applyTheme(index){
  const safeIndex = Number.isInteger(index) ? ((index % THEMES.length) + THEMES.length) % THEMES.length : 0
  const theme = THEMES[safeIndex]
  activeThemeIndex = safeIndex

  const root = document.documentElement
  root.style.setProperty('--bg', theme.bg)
  root.style.setProperty('--card', theme.card)
  root.style.setProperty('--text', theme.text)
  root.style.setProperty('--text-soft', theme.textSoft)
  root.style.setProperty('--accent', theme.accent)

  saveThemeIndex()
  renderThemeSwitcher()
}
function cycleTheme(){
  applyTheme(activeThemeIndex + 1)
}
function parseAlarmTime(value){
  const raw = (value || '').trim().toLowerCase().replace(/\s+/g, '')
  if(!raw) return 0

  let meridiem = null
  let timeStr = raw
  if(timeStr.endsWith('pm')){ meridiem = 'pm'; timeStr = timeStr.slice(0, -2) }
  else if(timeStr.endsWith('am')){ meridiem = 'am'; timeStr = timeStr.slice(0, -2) }

  let hours, minutes = 0
  if(timeStr.includes(':')){
    const parts = timeStr.split(':')
    hours = parseInt(parts[0], 10)
    minutes = parseInt(parts[1], 10)
  } else {
    hours = parseInt(timeStr, 10)
  }

  if(!Number.isFinite(hours) || hours < 0 || hours > 23) return 0
  if(!Number.isFinite(minutes) || minutes < 0 || minutes > 59) return 0

  const now = new Date()
  function makeTarget(h, m){
    const t = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0, 0)
    return t <= now ? new Date(t.getTime() + 86400000) : t
  }

  if(meridiem === 'pm'){
    if(hours !== 12) hours += 12
    if(hours > 23) return 0
  } else if(meridiem === 'am'){
    if(hours === 12) hours = 0
  } else if(hours >= 1 && hours <= 12){
    // Ambiguous — pick whichever AM/PM occurrence is soonest
    const tAM = makeTarget(hours === 12 ? 0 : hours, minutes)
    const tPM = makeTarget(hours === 12 ? 12 : hours + 12, minutes)
    const target = tAM < tPM ? tAM : tPM
    return Math.round((target.getTime() - now.getTime()) / 1000)
  }

  const target = makeTarget(hours, minutes)
  return Math.round((target.getTime() - now.getTime()) / 1000)
}
function formatTimerSeconds(totalSeconds){
  const safe = Math.max(0, Math.ceil(totalSeconds))
  const hours = Math.floor(safe / 3600)
  const minutes = Math.floor((safe % 3600) / 60)
  const seconds = safe % 60
  if(hours > 0) return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}
function clearTimer(){
  if(activeTimerHandle){
    clearTimeout(activeTimerHandle)
    activeTimerHandle = null
  }
  activeTimerEndsAt = 0
  activeTimerLabel = ''
  renderThemeSwitcher()
}
function isLibraryPage(pageId){
  return normalizePageId(pageId) === LIBRARY_PAGE_ID
}
function isGymPage(pageId){
  return normalizePageId(pageId) === GYM_PAGE_ID
}
function isJournalPage(pageId){
  return normalizePageId(pageId) === JOURNAL_PAGE_ID
}
function isFinancesPage(pageId){
  return normalizePageId(pageId) === FINANCES_PAGE_ID
}
function isCarbsPage(pageId){
  return normalizePageId(pageId) === CARBS_PAGE_ID
}
function isMusicPage(pageId){
  return normalizePageId(pageId) === MUSIC_PAGE_ID
}
function isAudioPage(pageId){
  return normalizePageId(pageId) === AUDIO_PAGE_ID
}
function isProtectedPage(pageId){
  const pid = normalizePageId(pageId)
  return pid === LIBRARY_PAGE_ID || pid === GYM_PAGE_ID || pid === JOURNAL_PAGE_ID || pid === FINANCES_PAGE_ID || pid === CARBS_PAGE_ID || pid === MUSIC_PAGE_ID || pid === AUDIO_PAGE_ID
}
function ensureLibraryPageExists(){
  const existing = pages.find((page)=>page && page.id===LIBRARY_PAGE_ID)
  if(existing){
    if(existing.title !== LIBRARY_PAGE_TITLE){
      existing.title = LIBRARY_PAGE_TITLE
      savePages()
    }
    return
  }

  const libraryPage = {
    id: LIBRARY_PAGE_ID,
    title: LIBRARY_PAGE_TITLE,
    created: new Date().toISOString()
  }

  pages.unshift(libraryPage)
  pageTabs[LIBRARY_PAGE_ID] = [getDefaultTab()]
  activeTabs[LIBRARY_PAGE_ID] = 'default'
  pageTitleFilters[LIBRARY_PAGE_ID] = []

  savePages()
  savePageTabs()
  saveActiveTabs()
  savePageTitleFilters()
}
function ensureGymPageExists(){
  const existing = pages.find((page)=>page && page.id===GYM_PAGE_ID)
  if(existing){
    if(existing.title !== GYM_PAGE_TITLE){
      existing.title = GYM_PAGE_TITLE
      savePages()
    }
    return
  }

  const gymPage = {
    id: GYM_PAGE_ID,
    title: GYM_PAGE_TITLE,
    created: new Date().toISOString()
  }

  pages.unshift(gymPage)
  pageTabs[GYM_PAGE_ID] = [getDefaultTab()]
  activeTabs[GYM_PAGE_ID] = 'default'
  pageTitleFilters[GYM_PAGE_ID] = []

  savePages()
  savePageTabs()
  saveActiveTabs()
  savePageTitleFilters()
}
function ensureJournalPageExists(){
  const existing = pages.find((page)=>page && page.id===JOURNAL_PAGE_ID)
  if(existing){
    let changed = false
    if(existing.title !== JOURNAL_PAGE_TITLE){
      existing.title = JOURNAL_PAGE_TITLE
      changed = true
    }
    if(!Array.isArray(pageTabs[JOURNAL_PAGE_ID]) || !pageTabs[JOURNAL_PAGE_ID].length){
      pageTabs[JOURNAL_PAGE_ID] = JOURNAL_TABS.map((tab)=>({...tab}))
      activeTabs[JOURNAL_PAGE_ID] = JOURNAL_TABS[0].id
      savePageTabs()
      saveActiveTabs()
    }else if(!pageTabs[JOURNAL_PAGE_ID].some((tab)=>tab && tab.id==='finances')){
      const tabs = pageTabs[JOURNAL_PAGE_ID]
      const trainingIndex = tabs.findIndex((tab)=>tab && tab.id==='training')
      const cashIndex = tabs.findIndex((tab)=>tab && tab.id==='cash')
      tabs.splice(trainingIndex >= 0 ? trainingIndex + 1 : cashIndex >= 0 ? cashIndex + 1 : tabs.length, 0, {id:'finances', title:'Finances'})
      savePageTabs()
    }
    if(changed) savePages()
    return
  }

  pages.unshift({
    id: JOURNAL_PAGE_ID,
    title: JOURNAL_PAGE_TITLE,
    created: new Date().toISOString()
  })
  pageTabs[JOURNAL_PAGE_ID] = JOURNAL_TABS.map((tab)=>({...tab}))
  activeTabs[JOURNAL_PAGE_ID] = JOURNAL_TABS[0].id
  pageTitleFilters[JOURNAL_PAGE_ID] = []

  savePages()
  savePageTabs()
  saveActiveTabs()
  savePageTitleFilters()
}
function ensureFinancesPageExists(){
  const existing = pages.find((page)=>page && page.id===FINANCES_PAGE_ID)
  if(existing){
    if(existing.title !== FINANCES_PAGE_TITLE){
      existing.title = FINANCES_PAGE_TITLE
      savePages()
    }
    if(!Array.isArray(pageTabs[FINANCES_PAGE_ID]) || !pageTabs[FINANCES_PAGE_ID].length){
      pageTabs[FINANCES_PAGE_ID] = [getDefaultTab()]
      activeTabs[FINANCES_PAGE_ID] = 'default'
      savePageTabs()
      saveActiveTabs()
    }
    return
  }

  pages.unshift({
    id: FINANCES_PAGE_ID,
    title: FINANCES_PAGE_TITLE,
    created: new Date().toISOString()
  })
  pageTabs[FINANCES_PAGE_ID] = [getDefaultTab()]
  activeTabs[FINANCES_PAGE_ID] = 'default'
  pageTitleFilters[FINANCES_PAGE_ID] = []

  savePages()
  savePageTabs()
  saveActiveTabs()
  savePageTitleFilters()
}
function ensureCarbsPageExists(){
  const existing = pages.find((page)=>page && page.id===CARBS_PAGE_ID)
  if(existing){
    if(existing.title !== CARBS_PAGE_TITLE){
      existing.title = CARBS_PAGE_TITLE
      savePages()
    }
    return
  }

  pages.unshift({
    id: CARBS_PAGE_ID,
    title: CARBS_PAGE_TITLE,
    created: new Date().toISOString()
  })
  pageTabs[CARBS_PAGE_ID] = [getDefaultTab()]
  activeTabs[CARBS_PAGE_ID] = 'default'
  pageTitleFilters[CARBS_PAGE_ID] = []

  savePages()
  savePageTabs()
  saveActiveTabs()
  savePageTitleFilters()
}
function ensureMusicPageExists(){
  const existing = pages.find((page)=>page && page.id===MUSIC_PAGE_ID)
  if(existing){
    if(existing.title !== MUSIC_PAGE_TITLE){
      existing.title = MUSIC_PAGE_TITLE
      savePages()
    }
    return
  }

  pages.unshift({
    id: MUSIC_PAGE_ID,
    title: MUSIC_PAGE_TITLE,
    created: new Date().toISOString()
  })
  pageTabs[MUSIC_PAGE_ID] = [getDefaultTab()]
  activeTabs[MUSIC_PAGE_ID] = 'default'
  pageTitleFilters[MUSIC_PAGE_ID] = []

  savePages()
  savePageTabs()
  saveActiveTabs()
  savePageTitleFilters()
}
function ensureAudioPageExists(){
  const existing = pages.find((page)=>page && page.id===AUDIO_PAGE_ID)
  if(existing){
    if(existing.title !== AUDIO_PAGE_TITLE){
      existing.title = AUDIO_PAGE_TITLE
      savePages()
    }
    return
  }

  pages.unshift({
    id: AUDIO_PAGE_ID,
    title: AUDIO_PAGE_TITLE,
    created: new Date().toISOString()
  })
  pageTabs[AUDIO_PAGE_ID] = [getDefaultTab()]
  activeTabs[AUDIO_PAGE_ID] = 'default'
  pageTitleFilters[AUDIO_PAGE_ID] = []

  savePages()
  savePageTabs()
  saveActiveTabs()
  savePageTitleFilters()
}
function createJournalData(){
  return {
    food: {essentials: [], buy: []},
    cash: {amazon: [], store: []},
    training: [],
    finances: {
      startingBalance: FINANCE_STARTING_BALANCE,
      workEntries: [],
      expenses: [],
      futureThroughMonth: '',
      collapsedMonths: [],
      collapsedPayPeriods: []
    }
  }
}
function loadJournalData(){
  try{
    const parsed = JSON.parse(localStorage.getItem(JOURNAL_DATA_KEY) || 'null')
    if(!parsed || typeof parsed !== 'object') return createJournalData()
    const empty = createJournalData()
    const cleanList = (list, includePurchaseFields = false)=>Array.isArray(list)
      ? list.filter((entry)=>entry && typeof entry.text === 'string' && entry.text.trim()).map((entry)=>({
          id: entry.id || uid(),
          text: entry.text.trim(),
          ...(includePurchaseFields ? {
            date: typeof entry.date === 'string' ? entry.date : '',
            checked: entry.checked === true || entry.checked === 'green'
              ? 'green'
              : entry.checked === 'yellow' ? 'yellow' : false
          } : {})
        }))
      : []
    const loaded = {
      food: {
        essentials: cleanList(parsed.food && parsed.food.essentials),
        buy: cleanList(parsed.food && parsed.food.buy)
      },
      cash: {
        amazon: cleanList(parsed.cash && parsed.cash.amazon, true),
        store: cleanList(parsed.cash && parsed.cash.store, true)
      },
      training: cleanList(parsed.training),
      finances: {
        startingBalance: Number.isFinite(parsed.finances && parsed.finances.startingBalance) && parsed.finances.startingBalance >= 0
          ? parsed.finances.startingBalance
          : FINANCE_STARTING_BALANCE,
        futureThroughMonth: isFinanceDate(parsed.finances && parsed.finances.futureThroughMonth) && parsed.finances.futureThroughMonth.endsWith('-01')
          ? parsed.finances.futureThroughMonth
          : '',
        collapsedMonths: Array.isArray(parsed.finances && parsed.finances.collapsedMonths)
          ? parsed.finances.collapsedMonths.filter((month)=>isFinanceDate(month) && month.endsWith('-01'))
          : [],
        collapsedPayPeriods: Array.isArray(parsed.finances && parsed.finances.collapsedPayPeriods)
          ? parsed.finances.collapsedPayPeriods.filter((payday)=>isFinanceDate(payday))
          : [],
        workEntries: Array.isArray(parsed.finances && parsed.finances.workEntries)
          ? parsed.finances.workEntries.filter((entry)=>entry && isFinanceDate(entry.date) && Number.isFinite(entry.hours) && entry.hours > 0 && entry.hours <= 24).map((entry)=>({
              id: entry.id || uid(),
              date: entry.date,
              hours: entry.hours,
              stats: entry.stats === true,
              holiday: entry.holiday === true,
              startTime: isFinanceTime(entry.startTime) ? entry.startTime : '',
              endTime: isFinanceTime(entry.endTime) ? entry.endTime : ''
            }))
          : [],
        expenses: Array.isArray(parsed.finances && parsed.finances.expenses)
          ? parsed.finances.expenses.filter((entry)=>entry && isFinanceDate(entry.date) && FINANCE_EXPENSE_CATEGORIES.some((category)=>category.id===entry.category) && Number.isFinite(entry.amount) && entry.amount > 0).map((entry)=>({
              id: entry.id || uid(),
              date: entry.date,
              category: entry.category,
              amount: entry.amount,
              text: typeof entry.text==='string' ? entry.text.trim() : '',
              voided: entry.voided === true || entry.returned === true || entry.paid === true
            }))
          : []
      }
    }

    const isCashReversed = localStorage.getItem(JOURNAL_CASH_REVERSED_KEY) === 'true'
    if(!isCashReversed){
      const reorderCashList = (list) => {
        if(!list || !list.length) return list
        const reversed = [...list].reverse()
        reversed.sort((a, b) => {
          if(a.date && b.date){
            return b.date.localeCompare(a.date)
          }
          if(a.date && !b.date) return -1
          if(!a.date && b.date) return 1
          return 0
        })
        return reversed
      }
      loaded.cash.amazon = reorderCashList(loaded.cash.amazon)
      loaded.cash.store = reorderCashList(loaded.cash.store)
      localStorage.setItem(JOURNAL_CASH_REVERSED_KEY, 'true')
      localStorage.setItem(JOURNAL_DATA_KEY, JSON.stringify(loaded))
    }

    return loaded
  }catch(e){ return createJournalData() }
}
let journalData = loadJournalData()
function saveJournalData(){ localStorage.setItem(JOURNAL_DATA_KEY, JSON.stringify(journalData)) }
function createQuickJournalPage(title){
  const firstTab = {id:uid(), title:'Notes', notes:[]}
  return {id:uid(), title, tabs:[firstTab], activeTabId:firstTab.id}
}
function normalizeQuickJournalPages(value){
  if(!Array.isArray(value)) return []
  return value
    .filter((page)=>page && typeof page.title==='string' && page.title.trim())
    .map((page)=>{
      const tabs = Array.isArray(page.tabs)
        ? page.tabs.filter((tab)=>tab && typeof tab.title==='string' && tab.title.trim()).map((tab)=>({
            id:typeof tab.id==='string' && tab.id ? tab.id : uid(),
            title:tab.title.trim(),
            notes:Array.isArray(tab.notes)
              ? tab.notes.filter((note)=>note && typeof note.text==='string').map((note)=>({
                  id:typeof note.id==='string' && note.id ? note.id : uid(),
                  text:note.text,
                  collapsed:note.collapsed === true
                }))
              : []
          }))
        : []
      const cleanTabs = tabs.length ? tabs : [{id:uid(), title:'Notes', notes:[]}]
      const activeTabId = cleanTabs.some((tab)=>tab.id===page.activeTabId) ? page.activeTabId : cleanTabs[0].id
      return {
        id:typeof page.id==='string' && page.id ? page.id : uid(),
        title:page.title.trim(),
        tabs:cleanTabs,
        activeTabId
      }
    })
}
function loadQuickJournalPages(){
  try{
    return normalizeQuickJournalPages(JSON.parse(localStorage.getItem(QUICK_JOURNAL_PAGES_KEY) || '[]'))
  }catch(error){
    console.error('Failed to load saved journal pages', error)
    return []
  }
}
let quickJournalPages = loadQuickJournalPages()
let activeQuickJournalPageId = (() => {
  try{
    const storedId = localStorage.getItem(QUICK_JOURNAL_ACTIVE_PAGE_KEY) || ''
    return quickJournalPages.some((page)=>page.id===storedId) ? storedId : ''
  }catch(error){
    console.error('Failed to load the active journal page', error)
    return ''
  }
})()
function saveQuickJournalPages(){
  localStorage.setItem(QUICK_JOURNAL_PAGES_KEY, JSON.stringify(quickJournalPages))
  localStorage.setItem(QUICK_JOURNAL_ACTIVE_PAGE_KEY, activeQuickJournalPageId)
}
function getActiveQuickJournalPage(){
  return quickJournalPages.find((page)=>page.id===activeQuickJournalPageId) || null
}
function selectQuickJournalPage(pageId){
  activeQuickJournalPageId = pageId || ''
  saveQuickJournalPages()
  if(!isJournalPage(currentPageId)){
    setCurrentPage(JOURNAL_PAGE_ID)
  }else{
    render()
  }
}
function createQuickJournalPageFromTitle(title){
  const page = createQuickJournalPage(title)
  quickJournalPages.push(page)
  activeQuickJournalPageId = page.id
  saveQuickJournalPages()
  if(!isJournalPage(currentPageId)) setCurrentPage(JOURNAL_PAGE_ID)
  else render()
}
function addQuickJournalTab(page, title){
  const tab = {id:uid(), title, notes:[]}
  page.tabs.push(tab)
  page.activeTabId = tab.id
  saveQuickJournalPages()
  render()
}
function addQuickJournalNote(page, tab){
  const note = {id:uid(), text:''}
  tab.notes.push(note)
  saveQuickJournalPages()
  render()
  requestAnimationFrame(()=>{
    const input = sections.querySelector(`[data-journal-note-id="${note.id}"]`)
    if(input) input.focus()
  })
}
function setQuickJournalNoteCollapsed(page, tab, note, collapsed){
  note.collapsed = collapsed
  saveQuickJournalPages()
  render()
  if(!collapsed){
    requestAnimationFrame(()=>{
      const input = sections.querySelector(`[data-journal-note-id="${note.id}"]`)
      if(input) input.focus()
    })
  }
}
function resizeQuickJournalNote(input){
  input.style.height = 'auto'
  input.style.height = `${input.scrollHeight}px`
  if(document.activeElement!==input) return
  const visibleBottom = sections.getBoundingClientRect().bottom - 70
  const overlap = input.getBoundingClientRect().bottom - visibleBottom
  if(overlap>0) sections.scrollTop += overlap
}
function renderQuickJournalPage(page){
  const tab = page.tabs.find((item)=>item.id===page.activeTabId) || page.tabs[0]
  page.activeTabId = tab.id
  const view = document.createElement('section')
  view.className = 'quick-journal-view'
  const heading = document.createElement('h1')
  heading.className = 'quick-journal-title'
  heading.textContent = page.title
  const addNoteButton = document.createElement('button')
  addNoteButton.type = 'button'
  addNoteButton.className = 'quick-journal-add-note'
  addNoteButton.textContent = '+'
  addNoteButton.title = 'Add a note to this tab'
  addNoteButton.setAttribute('aria-label', 'Add a note to this tab')
  addNoteButton.addEventListener('click', ()=>addQuickJournalNote(page, tab))
  view.appendChild(heading)
  const notes = document.createElement('div')
  notes.className = 'quick-journal-notes'
  if(!tab.notes.length){
    const empty = document.createElement('p')
    empty.className = 'quick-journal-empty'
    empty.textContent = 'Add a quick note with +'
    notes.appendChild(empty)
  }
  tab.notes.forEach((note, index)=>{
    const entry = document.createElement('div')
    entry.className = 'quick-journal-note-entry'
    if(note.collapsed){
      const preview = document.createElement('div')
      preview.className = 'quick-journal-note-preview'
      preview.textContent = note.text.split(/\r?\n/, 1)[0]
      preview.setAttribute('aria-label', `Note ${index + 1}: ${preview.text}`)
      entry.appendChild(preview)
    }else{
      const input = document.createElement('textarea')
      input.className = 'quick-journal-note'
      input.value = note.text
      input.placeholder = 'Write a note...'
      input.rows = 1
      input.dataset.journalNoteId = note.id
      input.setAttribute('aria-label', `Note ${index + 1}`)
      input.addEventListener('input', ()=>{
        note.text = input.value
        resizeQuickJournalNote(input)
        saveQuickJournalPages()
      })
      entry.appendChild(input)
    }
    const collapseButton = document.createElement('button')
    collapseButton.type = 'button'
    collapseButton.className = 'quick-journal-note-toggle'
    collapseButton.textContent = note.collapsed ? '+' : '-'
    collapseButton.setAttribute('aria-label', `${note.collapsed ? 'Expand' : 'Collapse'} note ${index + 1}`)
    collapseButton.addEventListener('click', ()=>setQuickJournalNoteCollapsed(page, tab, note, !note.collapsed))
    entry.appendChild(collapseButton)
    notes.appendChild(entry)
  })
  view.append(notes, addNoteButton)
  sections.appendChild(view)
  view.querySelectorAll('.quick-journal-note').forEach(resizeQuickJournalNote)
}
function renderJournalSidebar(){
  if(!journalSidebarEl) return
  journalSidebarEl.innerHTML = ''
  const heading = document.createElement('button')
  heading.type = 'button'
  heading.className = 'journal-sidebar-title'
  heading.textContent = 'Journal pages'
  heading.title = 'Open the default journal'
  heading.setAttribute('aria-label', 'Open the default journal')
  heading.addEventListener('click', ()=>selectQuickJournalPage(''))
  journalSidebarEl.appendChild(heading)
  const pageList = document.createElement('div')
  pageList.className = 'journal-sidebar-pages'
  quickJournalPages.forEach((page)=>{
    const row = document.createElement('div')
    row.className = 'journal-sidebar-row'
    const selectButton = document.createElement('button')
    selectButton.type = 'button'
    selectButton.className = `journal-sidebar-page${page.id===activeQuickJournalPageId ? ' selected' : ''}`
    selectButton.textContent = page.title
    selectButton.title = 'Click to open. Right-click to rename.'
    selectButton.addEventListener('click', ()=>selectQuickJournalPage(page.id))
    selectButton.addEventListener('contextmenu', (event)=>{
      event.preventDefault()
      const nextTitle = prompt('Rename journal page', page.title)
      if(!nextTitle || !nextTitle.trim()) return
      page.title = nextTitle.trim()
      saveQuickJournalPages()
      render()
    })
    const deleteButton = document.createElement('button')
    deleteButton.type = 'button'
    deleteButton.className = 'journal-sidebar-delete'
    deleteButton.textContent = '×'
    deleteButton.title = `Delete ${page.title}`
    deleteButton.setAttribute('aria-label', `Delete ${page.title}`)
    deleteButton.addEventListener('click', ()=>{
      if(!confirm(`Delete the "${page.title}" journal page and its notes?`)) return
      quickJournalPages = quickJournalPages.filter((item)=>item.id!==page.id)
      if(activeQuickJournalPageId===page.id) activeQuickJournalPageId = ''
      saveQuickJournalPages()
      render()
    })
    row.append(selectButton, deleteButton)
    pageList.appendChild(row)
  })
  const addPageButton = document.createElement('button')
  addPageButton.type = 'button'
  addPageButton.className = 'journal-sidebar-add'
  addPageButton.textContent = '+ New page'
  addPageButton.addEventListener('click', ()=>{
    openCreateForm('New journal page', [
      {label:'Page title', placeholder:'Page title', required:true}
    ], 'Create page', createQuickJournalPageFromTitle)
  })
  journalSidebarEl.append(pageList, addPageButton)
}
function createCarbsData(){
  return {items: [], entries: [], templates: [], target: CARBS_DEFAULT_TARGET}
}
function loadCarbsData(){
  try{
    const parsed = JSON.parse(localStorage.getItem(CARBS_DATA_KEY) || 'null')
    if(!parsed || typeof parsed !== 'object') return createCarbsData()
    const empty = createCarbsData()
    if(!Array.isArray(parsed.items)) parsed.items = empty.items
    if(!Array.isArray(parsed.entries)) parsed.entries = empty.entries
    if(!Array.isArray(parsed.templates)) parsed.templates = empty.templates
    if(!Number.isFinite(parsed.target) || parsed.target <= 0) parsed.target = empty.target
    parsed.entries.forEach((entry)=>{ if(!Array.isArray(entry.schedule)) entry.schedule = [] })
    return parsed
  }catch(e){ return createCarbsData() }
}
let carbsData = loadCarbsData()
function saveCarbsData(){ localStorage.setItem(CARBS_DATA_KEY, JSON.stringify(carbsData)) }
function loadAudioItems(){
  try{
    const parsed = JSON.parse(localStorage.getItem(AUDIO_ITEMS_KEY) || '[]')
    if(!Array.isArray(parsed)){
      console.error('Saved audio items are not in the expected list format')
      return []
    }
    return parsed
      .filter((item)=>item && typeof item.filename==='string' && (!item.filename || (/\.mp3$/i.test(item.filename) && !/[\/\\]/.test(item.filename))))
      .map((item)=>({
        id: typeof item.id==='string' && item.id ? item.id : uid(),
        filename: item.filename,
        title: typeof item.title==='string' && item.title.trim() ? item.title.trim() : item.filename.replace(/\.mp3$/i, '') || 'Untitled audio',
        script: typeof item.script==='string' ? item.script : '',
        scriptEdits: typeof item.scriptEdits==='string' ? item.scriptEdits : '',
        scriptSegments: Array.isArray(item.scriptSegments)
          ? item.scriptSegments.filter((segment)=>segment && (segment.type==='original' || segment.type==='addition') && typeof segment.text==='string').map((segment)=>({type:segment.type, text:segment.text}))
          : null
      }))
  }catch(error){
    console.error('Failed to load saved audio items', error)
    return []
  }
}
function saveAudioItems(){ localStorage.setItem(AUDIO_ITEMS_KEY, JSON.stringify(audioItems)) }
function loadFeatureShortcuts(){
  const defaults = FEATURE_SHORTCUTS.map((shortcut)=>({...shortcut}))
  try{
    const saved = JSON.parse(localStorage.getItem(FEATURE_SHORTCUTS_KEY) || 'null')
    if(!saved || typeof saved!=='object' || !Array.isArray(saved.order) || !saved.icons || typeof saved.icons!=='object') return defaults
    const byId = new Map(defaults.map((shortcut)=>[shortcut.id, shortcut]))
    const savedOrder = saved.order.map((id)=>id==='journal' ? 'finances' : id)
    const ordered = savedOrder
      .filter((id, index, order)=>typeof id==='string' && byId.has(id) && order.indexOf(id)===index)
      .map((id)=>byId.get(id))
    defaults.forEach((shortcut)=>{ if(!ordered.includes(shortcut)) ordered.push(shortcut) })
    return ordered.map((shortcut)=>{
      const savedIcon = saved.icons[shortcut.id] || (shortcut.id==='finances' ? saved.icons.journal : null)
      if(savedIcon && typeof savedIcon==='object'){
        const iconUrl = typeof savedIcon.iconUrl==='string' ? normalizeIconChoice(savedIcon.iconUrl) : ''
        return {
          ...shortcut,
          glyph: typeof savedIcon.glyph==='string' && savedIcon.glyph.trim() ? savedIcon.glyph.trim().slice(0, 8) : shortcut.glyph,
          iconUrl
        }
      }
      return {
        ...shortcut,
        glyph: typeof savedIcon==='string' && savedIcon.trim() ? savedIcon.trim().slice(0, 8) : shortcut.glyph,
        iconUrl: ''
      }
    })
  }catch(error){
    console.error('Failed to load feature icon settings', error)
    return defaults
  }
}
function saveFeatureShortcuts(){
  localStorage.setItem(FEATURE_SHORTCUTS_KEY, JSON.stringify({
    order: featureShortcuts.map((shortcut)=>shortcut.id),
    icons: Object.fromEntries(featureShortcuts.map((shortcut)=>[shortcut.id, {
      glyph: shortcut.glyph,
      iconUrl: shortcut.iconUrl || ''
    }]))
  }))
}
function loadPdfBookmarks(){
  try{
    const stored = JSON.parse(localStorage.getItem(PDF_BOOKMARKS_KEY) || '{}')
    if(!stored || typeof stored!=='object' || Array.isArray(stored)) throw new Error('Saved PDF bookmarks are not in the expected format')
    return Object.fromEntries(Object.entries(stored).map(([identity, bookmarks])=>[
      identity,
      Array.isArray(bookmarks)
        ? bookmarks.filter((bookmark)=>bookmark && Number.isInteger(bookmark.page) && bookmark.page>0).map((bookmark)=>({
          id: typeof bookmark.id==='string' && bookmark.id ? bookmark.id : uid(),
          page: bookmark.page,
          note: typeof bookmark.note==='string' ? bookmark.note.slice(0, 120) : ''
        }))
        : []
    ]))
  }catch(error){
    console.error('Failed to load PDF bookmarks', error)
    return {}
  }
}
function setPdfStatus(message, isError=false){
  if(!pdfStatusEl) return
  pdfStatusEl.textContent = message
  pdfStatusEl.classList.toggle('error', isError)
}
function savePdfBookmarks(){
  localStorage.setItem(PDF_BOOKMARKS_KEY, JSON.stringify(pdfBookmarks))
}
function getCurrentPdfBookmarks(){
  return pdfDocumentIdentity ? (pdfBookmarks[pdfDocumentIdentity] || []) : []
}
function renderPdfBookmarks(){
  if(!pdfBookmarksListEl) return
  pdfBookmarksListEl.innerHTML = ''
  const bookmarks = getCurrentPdfBookmarks()
  if(!bookmarks.length){
    const empty = document.createElement('p')
    empty.className = 'pdf-bookmarks-empty'
    empty.textContent = pdfDocument ? 'No bookmarks for this PDF yet.' : 'Load a PDF to see its bookmarks.'
    pdfBookmarksListEl.appendChild(empty)
    return
  }
  bookmarks.forEach((bookmark)=>{
    const row = document.createElement('div')
    row.className = 'pdf-bookmark-row'
    const jump = document.createElement('button')
    jump.type = 'button'
    jump.className = 'pdf-bookmark-jump'
    jump.textContent = bookmark.note ? `Page ${bookmark.page} · ${bookmark.note}` : `Page ${bookmark.page}`
    jump.title = jump.textContent
    jump.addEventListener('click', ()=>{ void renderPdfPage(bookmark.page) })
    const remove = document.createElement('button')
    remove.type = 'button'
    remove.className = 'pdf-bookmark-remove'
    remove.textContent = '×'
    remove.title = `Remove bookmark for page ${bookmark.page}`
    remove.setAttribute('aria-label', remove.title)
    remove.addEventListener('click', ()=>{
      const current = getCurrentPdfBookmarks()
      pdfBookmarks[pdfDocumentIdentity] = current.filter((entry)=>entry.id!==bookmark.id)
      try{
        savePdfBookmarks()
        renderPdfBookmarks()
      }catch(error){
        pdfBookmarks[pdfDocumentIdentity] = current
        console.error('Failed to remove PDF bookmark from browser storage', error)
        setPdfStatus('This bookmark could not be removed from browser storage.', true)
      }
    })
    row.append(jump, remove)
    pdfBookmarksListEl.appendChild(row)
  })
}
function updatePdfControls(){
  const loaded = Boolean(pdfDocument)
  if(pdfPreviousBtn) pdfPreviousBtn.disabled = !loaded || pdfCurrentPage<=1
  if(pdfNextBtn) pdfNextBtn.disabled = !loaded || pdfCurrentPage>=pdfDocument.numPages
  if(pdfPageInputEl){
    pdfPageInputEl.disabled = !loaded
    pdfPageInputEl.value = String(pdfCurrentPage)
    pdfPageInputEl.max = loaded ? String(pdfDocument.numPages) : '1'
  }
  if(pdfPageCountEl) pdfPageCountEl.textContent = loaded ? String(pdfDocument.numPages) : '—'
  if(pdfZoomOutBtn) pdfZoomOutBtn.disabled = !loaded || pdfScale<=0.5
  if(pdfZoomInBtn) pdfZoomInBtn.disabled = !loaded || pdfScale>=2.5
  if(pdfZoomLabelEl) pdfZoomLabelEl.textContent = `${Math.round(pdfScale * 100)}%`
  if(pdfAddBookmarkBtn) pdfAddBookmarkBtn.disabled = !loaded
}
async function renderPdfPage(pageNumber){
  if(!pdfDocument || !Number.isInteger(pageNumber) || pageNumber<1 || pageNumber>pdfDocument.numPages) return
  pdfCurrentPage = pageNumber
  const version = ++pdfRenderVersion
  if(pdfRenderTask){
    pdfRenderTask.cancel()
    pdfRenderTask = null
  }
  updatePdfControls()
  setPdfStatus(`Rendering page ${pageNumber}…`)
  try{
    const page = await pdfDocument.getPage(pageNumber)
    if(version!==pdfRenderVersion) return
    const viewport = page.getViewport({scale:pdfScale})
    const outputScale = Math.min(window.devicePixelRatio || 1, 2)
    pdfCanvasEl.width = Math.floor(viewport.width * outputScale)
    pdfCanvasEl.height = Math.floor(viewport.height * outputScale)
    pdfCanvasEl.style.width = `${Math.floor(viewport.width)}px`
    pdfCanvasEl.style.height = `${Math.floor(viewport.height)}px`
    const context = pdfCanvasEl.getContext('2d')
    if(!context) throw new Error('Canvas 2D context is unavailable')
    pdfRenderTask = page.render({
      canvasContext:context,
      viewport,
      transform:outputScale===1 ? null : [outputScale, 0, 0, outputScale, 0, 0]
    })
    await pdfRenderTask.promise
    if(version===pdfRenderVersion) setPdfStatus(`Page ${pageNumber} of ${pdfDocument.numPages}`)
  }catch(error){
    if(error && error.name==='RenderingCancelledException') return
    if(version!==pdfRenderVersion) return
    console.error('Failed to render PDF page', error)
    setPdfStatus('This PDF page could not be rendered.', true)
  }finally{
    if(version===pdfRenderVersion) pdfRenderTask = null
  }
}
async function openPdfSource(source, file=null){
  if(!window.pdfjsLib){
    setPdfStatus('The PDF reader library did not load. Check your connection and reload the page.', true)
    return
  }
  let documentSource
  let identity
  let normalizedSource = ''
  if(file){
    identity = `local-file:${file.name}:${file.size}:${file.lastModified}`
  }else{
    if(isPdfErrorText(source)){
      setPdfStatus('That looks like a previous error message, not a PDF address. Enter the actual PDF URL or choose a file.', true)
      return
    }
    try{
      const parsed = new URL(source.trim(), location.href)
      if(parsed.protocol!=='http:' && parsed.protocol!=='https:') throw new Error('Only HTTP and HTTPS PDF paths are supported')
      normalizedSource = parsed.href
    }catch(error){
      setPdfStatus('Enter a valid HTTP(S) PDF URL or a path served by this website.', true)
      return
    }
    documentSource = normalizedSource
    identity = normalizedSource
  }
  const loadVersion = ++pdfLoadVersion
  if(pdfRenderTask){
    pdfRenderTask.cancel()
    pdfRenderTask = null
  }
  pdfRenderVersion++
  if(pdfDocument){
    void pdfDocument.destroy().catch((error)=>console.error('Failed to release the previous PDF document', error))
  }
  pdfDocument = null
  pdfDocumentIdentity = ''
  pdfCurrentPage = 1
  pdfScale = 1
  pdfCanvasEl.width = 0
  pdfCanvasEl.height = 0
  updatePdfControls()
  renderPdfBookmarks()
  setPdfStatus('Loading PDF…')
  try{
    if(file) documentSource = new Uint8Array(await file.arrayBuffer())
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js'
    const loadingTask = window.pdfjsLib.getDocument(file ? {data:documentSource} : {url:documentSource})
    let downloadComplete = false
    loadingTask.onProgress = ({loaded, total})=>{
      if(loadVersion!==pdfLoadVersion || downloadComplete) return
      const progress = total ? ` ${Math.min(100, Math.floor(loaded / total * 100))}%` : ''
      setPdfStatus(`Downloading PDF…${progress}`)
    }
    const loadedDocument = await loadingTask.promise
    downloadComplete = true
    if(loadVersion!==pdfLoadVersion){
      await loadedDocument.destroy()
      return
    }
    pdfDocument = loadedDocument
    pdfDocumentIdentity = identity
    let sourceSaveError = false
    if(file){
      pdfSourceInputEl.value = ''
    }else{
      pdfSourceInputEl.value = source.trim()
      pdfSavedSource = normalizedSource
      try{
        localStorage.setItem(PDF_SOURCE_KEY, pdfSavedSource)
      }catch(error){
        sourceSaveError = true
        console.error('Failed to save the PDF source in browser storage', error)
      }
    }
    updatePdfControls()
    renderPdfBookmarks()
    await renderPdfPage(1)
    if(sourceSaveError) setPdfStatus('PDF loaded, but its source could not be saved in browser storage.', true)
  }catch(error){
    if(loadVersion!==pdfLoadVersion) return
    console.error('Failed to load PDF', error)
    pdfDocument = null
    pdfDocumentIdentity = ''
    updatePdfControls()
    renderPdfBookmarks()
    if(!file && new URL(normalizedSource).origin!==location.origin && /failed to fetch|network request failed|cors/i.test(error.message || '')){
      setPdfStatus('This PDF host is not allowing the website to fetch the file (CORS). Download the PDF and use Choose file, or host it in this website’s pdfs/ folder.', true)
      return
    }
    setPdfStatus(`The PDF could not be loaded. Check the path, access permissions, and online host CORS settings. ${error.message || ''}`.trim(), true)
  }
}
function togglePdfMode(){
  pdfModeOpen = !pdfModeOpen
  document.body.classList.toggle('pdf-mode', pdfModeOpen)
  document.body.classList.toggle('mobile-page-open', pdfModeOpen)
  if(pdfModeOpen && !pdfDocument && pdfSavedSource) void openPdfSource(pdfSavedSource)
  renderThemeSwitcher()
}
let carbsPickingEntryId = null
let carbsSchedulingEntryId = null
let carbsSchedulingSelectedItemId = null
function carbsItemById(itemId){ return carbsData.items.find((item)=>item.id===itemId) || null }
function carbsSumForList(list){
  return list.reduce((total, itemId)=>{
    const item = carbsItemById(itemId)
    return total + (item ? item.value : 0)
  }, 0)
}
function carbsEntryTotal(entry){
  return carbsSumForList(entry.produce) + carbsSumForList(entry.starch)
}
function addCarbsItem(name, colorId, value){
  const trimmed = (name || '').trim()
  if(!trimmed) return
  const color = carbsColorInfo(colorId)
  carbsData.items.push({id: uid(), name: trimmed, color: color.id, group: color.group, value})
  saveCarbsData()
}
function deleteCarbsItem(itemId){
  carbsData.items = carbsData.items.filter((item)=>item.id!==itemId)
  carbsData.entries.forEach((entry)=>{
    entry.produce = entry.produce.filter((id)=>id!==itemId)
    entry.starch = entry.starch.filter((id)=>id!==itemId)
  })
  carbsData.templates.forEach((tpl)=>{
    tpl.produce = tpl.produce.filter((id)=>id!==itemId)
    tpl.starch = tpl.starch.filter((id)=>id!==itemId)
  })
  saveCarbsData()
  render()
}
function addCarbsEntry(){
  const entry = {id: uid(), produce: [], starch: [], schedule: []}
  carbsData.entries.push(entry)
  carbsPickingEntryId = entry.id
  saveCarbsData()
  render()
}
function deleteCarbsEntry(entryId){
  carbsData.entries = carbsData.entries.filter((entry)=>entry.id!==entryId)
  if(carbsPickingEntryId === entryId) carbsPickingEntryId = null
  if(carbsSchedulingEntryId === entryId){ carbsSchedulingEntryId = null; carbsSchedulingSelectedItemId = null }
  saveCarbsData()
  render()
}
function addItemToCarbsEntry(entry, item){
  const list = item.group === 'produce' ? entry.produce : entry.starch
  list.push(item.id)
  saveCarbsData()
  render()
}
function removeItemFromCarbsEntryAt(entry, group, index){
  const list = group === 'produce' ? entry.produce : entry.starch
  list.splice(index, 1)
  saveCarbsData()
  render()
}
function saveCarbsEntryAsTemplate(entry){
  const name = (prompt('Template name?') || '').trim()
  if(!name) return
  carbsData.templates.push({id: uid(), name, produce: [...entry.produce], starch: [...entry.starch]})
  saveCarbsData()
  render()
}
function useCarbsTemplate(template){
  const entry = {id: uid(), produce: [...template.produce], starch: [...template.starch], schedule: []}
  carbsData.entries.push(entry)
  saveCarbsData()
  render()
}
function deleteCarbsTemplate(templateId){
  carbsData.templates = carbsData.templates.filter((tpl)=>tpl.id!==templateId)
  saveCarbsData()
  render()
}
function toggleCarbsScheduling(entry){
  const isActive = carbsSchedulingEntryId === entry.id
  carbsSchedulingEntryId = isActive ? null : entry.id
  carbsSchedulingSelectedItemId = null
  if(!isActive) carbsPickingEntryId = null
  render()
}
function selectCarbsScheduleItem(itemId){
  carbsSchedulingSelectedItemId = carbsSchedulingSelectedItemId === itemId ? null : itemId
  render()
}
function assignCarbsScheduleHour(entry, hour){
  if(!carbsSchedulingSelectedItemId) return
  if(!Array.isArray(entry.schedule)) entry.schedule = []
  entry.schedule.push({id: uid(), itemId: carbsSchedulingSelectedItemId, hour})
  carbsSchedulingSelectedItemId = null
  saveCarbsData()
  render()
}
function removeCarbsScheduleItem(entry, scheduleId){
  entry.schedule = (entry.schedule || []).filter((slot)=>slot.id!==scheduleId)
  saveCarbsData()
  render()
}
function moveJournalItem(list, itemId, direction){
  const index = list.findIndex((item)=>item.id===itemId)
  const nextIndex = index + direction
  if(index < 0 || nextIndex < 0 || nextIndex >= list.length) return
  const [item] = list.splice(index, 1)
  list.splice(nextIndex, 0, item)
  saveJournalData()
  render()
}
function showJournalItemActions(row, list, item){
  row.parentElement.querySelectorAll('.journal-actions').forEach((actions)=>actions.remove())
  const actions = document.createElement('div')
  actions.className = 'journal-actions'
  const index = list.indexOf(item)
  const moveUp = document.createElement('button')
  moveUp.type = 'button'
  moveUp.textContent = 'Up'
  moveUp.disabled = index <= 0
  moveUp.addEventListener('click', (event)=>{
    event.stopPropagation()
    moveJournalItem(list, item.id, -1)
  })
  const moveDown = document.createElement('button')
  moveDown.type = 'button'
  moveDown.textContent = 'Down'
  moveDown.disabled = index >= list.length - 1
  moveDown.addEventListener('click', (event)=>{
    event.stopPropagation()
    moveJournalItem(list, item.id, 1)
  })
  const deleteButton = document.createElement('button')
  deleteButton.type = 'button'
  deleteButton.textContent = 'Delete'
  deleteButton.className = 'journal-delete'
  deleteButton.addEventListener('click', (event)=>{
    event.stopPropagation()
    const itemIndex = list.indexOf(item)
    if(itemIndex < 0) return
    list.splice(itemIndex, 1)
    saveJournalData()
    render()
  })
  actions.appendChild(moveUp)
  actions.appendChild(moveDown)
  actions.appendChild(deleteButton)
  row.appendChild(actions)
}
function addJournalItem(list, input, dateInput = null, prepend = false){
  const text = input.value.trim()
  if(!text) return
  const entry = {id: uid(), text}
  if(dateInput){
    entry.date = dateInput.value
    entry.checked = false
  }
  if(prepend){
    list.unshift(entry)
  }else{
    list.push(entry)
  }
  saveJournalData()
  render()
}
function renderJournalInput(list, includeDate = false, placeholder = 'Add an item', prepend = false){
  const form = document.createElement('form')
  form.className = `journal-add-form${includeDate ? ' journal-cash-add-form' : ''}`
  const input = document.createElement('input')
  input.type = 'text'
  input.placeholder = placeholder
  input.className = 'journal-input'
  let dateInput = null
  if(includeDate){
    dateInput = document.createElement('input')
    dateInput.type = 'date'
    dateInput.className = 'journal-date-input'
    const today = new Date()
    dateInput.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  }
  const submit = document.createElement('button')
  submit.type = 'submit'
  submit.className = 'journal-submit'
  submit.textContent = '+'
  submit.title = 'Add item'
  form.appendChild(input)
  if(dateInput) form.appendChild(dateInput)
  form.appendChild(submit)
  form.addEventListener('submit', (event)=>{
    event.preventDefault()
    addJournalItem(list, input, dateInput, prepend)
  })
  return form
}
function renderJournalList(list, title, options = {}){
  const section = document.createElement('section')
  section.className = 'journal-list-section'
  const heading = document.createElement('h2')
  heading.className = 'journal-list-title'
  heading.textContent = title
  section.appendChild(heading)
  if(options.addFirst) section.appendChild(renderJournalInput(list, options.includeDate, options.inputPlaceholder, options.prepend))
  const listEl = document.createElement('div')
  listEl.className = 'journal-items'
  list.forEach((item)=>{
    const row = document.createElement('div')
    row.className = 'journal-item'
    if(options.checkable) {
      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      const checkState = item.checked === 'green' || item.checked === 'yellow' ? item.checked : 'white'
      checkbox.checked = checkState !== 'white'
      checkbox.className = 'journal-checkbox'
      checkbox.dataset.state = checkState
      checkbox.setAttribute('aria-label', `${item.text}: ${checkState}`)
      checkbox.addEventListener('click', (event)=>{
        event.preventDefault()
        item.checked = checkState === 'white' ? 'green' : checkState === 'green' ? 'yellow' : false
        saveJournalData()
        render()
      })
      row.appendChild(checkbox)
    }
    const text = document.createElement('span')
    text.className = 'journal-item-text'
    text.textContent = item.text
    row.appendChild(text)
    if(options.includeDate && item.date){
      const date = document.createElement('span')
      date.className = 'journal-item-date'
      date.textContent = item.date
      row.appendChild(date)
    }
    const press = attachLongPress(row, ()=>showJournalItemActions(row, list, item))
    row.addEventListener('click', ()=>{ press.consume() })
    listEl.appendChild(row)
  })
  section.appendChild(listEl)
  if(!options.addFirst) section.appendChild(renderJournalInput(list, options.includeDate, options.inputPlaceholder, options.prepend))
  return section
}
function renderJournal(tabId){
  const view = document.createElement('div')
  view.className = `journal-view journal-${tabId}-view`
  if(tabId==='food'){
    view.appendChild(renderJournalList(journalData.food.essentials, 'Essentials'))
    view.appendChild(renderJournalList(journalData.food.buy, 'Buy'))
  }else if(tabId==='cash'){
    view.appendChild(renderJournalList(journalData.cash.amazon, 'Amazon', {addFirst:true, includeDate:true, inputPlaceholder:'What did you buy?', checkable:true, prepend:true}))
    view.appendChild(renderJournalList(journalData.cash.store, 'Store', {addFirst:true, includeDate:true, inputPlaceholder:'What did you buy?', prepend:true}))
  }else if(tabId==='training'){
    view.appendChild(renderJournalList(journalData.training, 'Training', {addFirst:true, includeDate:true, inputPlaceholder:'Add training'}))
  }else if(tabId==='finances'){
    renderFinances(view)
  }
  sections.appendChild(view)
}

function financeDateString(date){
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}
function parseFinanceDate(value){
  const [year, month, day] = value.split('-').map(Number)
  return new Date(year, month - 1, day, 12)
}
function isFinanceDate(value){
  return typeof value==='string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && financeDateString(parseFinanceDate(value))===value
}
function isFinanceTime(value){
  return typeof value==='string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
}
function addFinanceDays(value, days){
  const date = parseFinanceDate(value)
  date.setDate(date.getDate() + days)
  return financeDateString(date)
}
function addFinanceMonths(value, months){
  const date = parseFinanceDate(value)
  date.setMonth(date.getMonth() + months)
  return financeDateString(date)
}
function formatFinanceDate(value, options = {month:'short', day:'numeric'}){
  return parseFinanceDate(value).toLocaleDateString(undefined, options)
}
function formatFinanceMoney(value){
  return new Intl.NumberFormat(undefined, {style:'currency', currency:'USD'}).format(value)
}
function formatFinanceTime(value){
  const [hour, minute] = value.split(':').map(Number)
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
}
function getFinanceMonths(){
  const today = parseFinanceDate(financeDateString(new Date()))
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-01`
  const futureThroughMonth = journalData.finances.futureThroughMonth
  const lastMonth = isFinanceDate(futureThroughMonth) && futureThroughMonth.endsWith('-01') && futureThroughMonth > currentMonth
    ? futureThroughMonth
    : currentMonth
  const months = []
  let start = FINANCE_FIRST_MONTH
  while(start <= lastMonth){
    const end = addFinanceDays(addFinanceMonths(start, 1), -1)
    const paychecks = []
    let payday = FINANCE_PAYDAY_ANCHOR
    while(payday < start) payday = addFinanceDays(payday, 14)
    while(payday <= end){
      paychecks.push({
        payday,
        start:addFinanceDays(payday, -18),
        end:addFinanceDays(payday, -5)
      })
      payday = addFinanceDays(payday, 14)
    }
    months.push({start, end, paychecks})
    start = addFinanceMonths(start, 1)
  }
  if(!months.length){
    const end = addFinanceDays(addFinanceMonths(start, 1), -1)
    months.push({start, end, paychecks:[]})
  }
  return months
}
function financeEntryEarnings(entry){
  const shiftRate = FINANCE_HOURLY_RATE * (entry.holiday ? 2 : 1)
  const statsPay = entry.stats ? FINANCE_STAT_HOURS * FINANCE_HOURLY_RATE : 0
  return entry.hours * shiftRate + statsPay
}
function sortFinanceEntriesNewestFirst(entries){
  return entries.slice().sort((a, b)=>b.date.localeCompare(a.date))
}
function getCurrentFinanceMonthSummary(summaries, today=new Date()){
  const monthStart = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-01`
  return summaries.find((summary)=>summary.month.start === monthStart) || null
}
function getFinanceCategoryTotals(expenses){
  const totalFor = (category)=>expenses.reduce((sum, entry)=>{
    return sum + (entry.category === category && !entry.voided ? entry.amount : 0)
  }, 0)
  return {grocery:totalFor('grocery'), amazon:totalFor('amazon')}
}
function renderFinanceWorkForm(period){
  const details = document.createElement('details')
  details.className = 'finance-work-details'
  const summary = document.createElement('summary')
  summary.textContent = 'Select work days'
  details.appendChild(summary)
  const form = document.createElement('form')
  form.className = 'finance-work-form'
  const selectedDates = new Set()
  const loggedDates = new Set(journalData.finances.workEntries
    .filter((entry)=>entry.date >= period.start && entry.date <= period.end)
    .map((entry)=>entry.date))
  const calendar = document.createElement('div')
  calendar.className = 'finance-work-calendar'
  const weekdayRow = document.createElement('div')
  weekdayRow.className = 'finance-work-weekdays'
  for(let day=0; day<7; day += 1){
    const weekday = document.createElement('span')
    weekday.textContent = formatFinanceDate(addFinanceDays(period.start, day), {weekday:'short'})
    weekdayRow.appendChild(weekday)
  }
  calendar.appendChild(weekdayRow)
  const dayGrid = document.createElement('div')
  dayGrid.className = 'finance-work-day-grid'
  let weekGrid = null
  const selectedSummary = document.createElement('div')
  selectedSummary.className = 'finance-work-selection-summary'
  const updateSelectionSummary = ()=>{
    selectedSummary.textContent = selectedDates.size
      ? `${selectedDates.size} day${selectedDates.size===1 ? '' : 's'} selected`
      : 'No days selected'
    submit.disabled = selectedDates.size === 0
  }
  for(let offset=0; offset<14; offset += 1){
    if(offset % 7 === 0){
      weekGrid = document.createElement('div')
      weekGrid.className = 'finance-work-week'
      dayGrid.appendChild(weekGrid)
    }
    const date = addFinanceDays(period.start, offset)
    const dayButton = document.createElement('button')
    dayButton.type = 'button'
    dayButton.className = 'finance-work-day'
    dayButton.textContent = `${formatFinanceDate(date, {weekday:'short'})} ${parseFinanceDate(date).getDate()}`
    dayButton.title = formatFinanceDate(date, {weekday:'long', month:'long', day:'numeric', year:'numeric'})
    dayButton.setAttribute('aria-pressed', 'false')
    if(loggedDates.has(date)){
      dayButton.disabled = true
      dayButton.classList.add('finance-work-day-logged')
      dayButton.title += ' · Already logged'
    }else{
      dayButton.addEventListener('click', ()=>{
        if(selectedDates.has(date)){
          selectedDates.delete(date)
          dayButton.classList.remove('selected')
          dayButton.setAttribute('aria-pressed', 'false')
        }else{
          selectedDates.add(date)
          dayButton.classList.add('selected')
          dayButton.setAttribute('aria-pressed', 'true')
        }
        updateSelectionSummary()
      })
    }
    weekGrid.appendChild(dayButton)
  }
  calendar.appendChild(dayGrid)
  const timeFields = document.createElement('div')
  timeFields.className = 'finance-work-time-fields'
  const startLabel = document.createElement('label')
  startLabel.textContent = 'Start'
  const startTime = document.createElement('input')
  startTime.type = 'time'
  startTime.value = '06:00'
  startTime.required = true
  startTime.setAttribute('aria-label', 'Shift start time')
  startLabel.appendChild(startTime)
  const endLabel = document.createElement('label')
  endLabel.textContent = 'End'
  const endTime = document.createElement('input')
  endTime.type = 'time'
  endTime.value = '11:00'
  endTime.required = true
  endTime.setAttribute('aria-label', 'Shift end time')
  endLabel.appendChild(endTime)
  timeFields.append(startLabel, endLabel)
  const statsLabel = document.createElement('label')
  const stats = document.createElement('input')
  stats.type = 'checkbox'
  statsLabel.append(stats, document.createTextNode(`Stats (+${FINANCE_STAT_HOURS}h)`))
  const holidayLabel = document.createElement('label')
  const holiday = document.createElement('input')
  holiday.type = 'checkbox'
  holidayLabel.append(holiday, document.createTextNode('Holiday (double time)'))
  const submit = document.createElement('button')
  submit.type = 'submit'
  submit.textContent = 'Add selected days'
  submit.disabled = true
  form.append(calendar, selectedSummary, timeFields, statsLabel, holidayLabel, submit)
  startTime.addEventListener('input', ()=>endTime.setCustomValidity(''))
  endTime.addEventListener('input', ()=>endTime.setCustomValidity(''))
  form.addEventListener('submit', (event)=>{
    event.preventDefault()
    if(!form.reportValidity()) return
    const startMinutes = Number(startTime.value.slice(0, 2)) * 60 + Number(startTime.value.slice(3))
    const endMinutes = Number(endTime.value.slice(0, 2)) * 60 + Number(endTime.value.slice(3))
    if(endMinutes <= startMinutes){
      endTime.setCustomValidity('End time must be later than start time.')
      endTime.reportValidity()
      return
    }
    const hours = (endMinutes - startMinutes) / 60
    const entries = Array.from(selectedDates).map((date)=>({
      id: uid(),
      date,
      hours,
      stats: stats.checked,
      holiday: holiday.checked,
      startTime: startTime.value,
      endTime: endTime.value
    }))
    journalData.finances.workEntries.push(...entries)
    saveJournalData()
    render()
  })
  details.appendChild(form)
  return details
}
function renderFinanceExpenseForm(category, period){
  const form = document.createElement('form')
  form.className = 'finance-entry-form finance-expense-form'
  const date = document.createElement('input')
  date.type = 'date'
  date.required = true
  date.min = period.start
  date.max = period.end
  const today = financeDateString(new Date())
  date.value = today >= period.start && today <= period.end ? today : period.start
  date.setAttribute('aria-label', 'Purchase date')
  const amount = document.createElement('input')
  amount.type = 'number'
  amount.min = '0.01'
  amount.step = '0.01'
  amount.required = true
  amount.placeholder = 'Amount'
  amount.setAttribute('aria-label', 'Purchase amount')
  const description = document.createElement('input')
  description.type = 'text'
  description.maxLength = 100
  description.placeholder = 'Note (optional)'
  description.setAttribute('aria-label', 'Purchase note')
  const submit = document.createElement('button')
  submit.type = 'submit'
  submit.textContent = 'Add'
  const cancel = document.createElement('button')
  cancel.type = 'button'
  cancel.textContent = 'Cancel'
  cancel.addEventListener('click', ()=>form.remove())
  form.append(date, amount, description, submit, cancel)
  form.addEventListener('submit', (event)=>{
    event.preventDefault()
    if(!form.reportValidity()) return
    journalData.finances.expenses.push({
      id: uid(),
      date: date.value,
      category: category.id,
      amount: Number(amount.value),
      text: description.value.trim(),
      voided: false
    })
    saveJournalData()
    render()
  })
  return form
}
function renderFinances(view){
  view.classList.add('finance-view')
  const data = journalData.finances
  let runningBalance = data.startingBalance
  const months = getFinanceMonths()
  const summaries = months.map((month)=>{
    const paychecks = month.paychecks.map((paycheck)=>{
      const workEntries = data.workEntries.filter((entry)=>entry.date >= paycheck.start && entry.date <= paycheck.end)
      return {...paycheck, workEntries, income:workEntries.reduce((sum, entry)=>sum + financeEntryEarnings(entry), 0)}
    })
    const expenses = data.expenses.filter((entry)=>entry.date >= month.start && entry.date <= month.end)
    const income = paychecks.reduce((sum, paycheck)=>sum + paycheck.income, 0)
    const spending = expenses.reduce((sum, entry)=>sum + (entry.voided ? 0 : entry.amount), 0)
    const categoryTotals = getFinanceCategoryTotals(expenses)
    const summary = {month, paychecks, expenses, income, spending, categoryTotals, startBalance:runningBalance, endBalance:runningBalance + income - spending}
    runningBalance = summary.endBalance
    return summary
  })

  const overview = document.createElement('section')
  overview.className = 'finance-overview'
  const startingField = document.createElement('label')
  startingField.className = 'finance-starting-field'
  const firstMonthLabel = parseFinanceDate(FINANCE_FIRST_MONTH).toLocaleDateString(undefined, {month:'long', year:'numeric'})
  startingField.appendChild(document.createTextNode(`Starting balance before ${firstMonthLabel}`))
  const startingInput = document.createElement('input')
  startingInput.type = 'number'
  startingInput.min = '0'
  startingInput.step = '0.01'
  startingInput.required = true
  startingInput.value = String(data.startingBalance)
  startingInput.setAttribute('aria-label', 'Starting balance')
  startingInput.addEventListener('change', ()=>{
    if(!startingInput.validity.valid || startingInput.value === ''){
      startingInput.reportValidity()
      startingInput.value = String(data.startingBalance)
      return
    }
    data.startingBalance = Number(startingInput.value)
    saveJournalData()
    render()
  })
  startingField.appendChild(startingInput)
  overview.appendChild(startingField)
  const current = getCurrentFinanceMonthSummary(summaries)
  const balance = document.createElement('div')
  balance.className = 'finance-current-balance'
  const balanceLabel = document.createElement('span')
  balanceLabel.textContent = 'Projected balance through current month'
  const balanceValue = document.createElement('strong')
  balanceValue.textContent = formatFinanceMoney(current ? current.endBalance : data.startingBalance)
  balance.append(balanceLabel, balanceValue)
  overview.appendChild(balance)
  const schedule = document.createElement('p')
  schedule.className = 'finance-schedule'
  schedule.textContent = `Calendar-month blocks. Paydays are every other Thursday, anchored to Nov 12, 2026; each paycheck covers the 14 days ending the Saturday before payday. Shifts are paid at ${formatFinanceMoney(FINANCE_HOURLY_RATE)}/hour.`
  overview.appendChild(schedule)
  const nextBlockButton = document.createElement('button')
  nextBlockButton.type = 'button'
  nextBlockButton.className = 'finance-next-block'
  nextBlockButton.textContent = 'Add next month block'
  nextBlockButton.addEventListener('click', ()=>{
    data.futureThroughMonth = addFinanceMonths(months[months.length - 1].start, 1)
    saveJournalData()
    render()
  })
  overview.appendChild(nextBlockButton)
  view.appendChild(overview)

  summaries.slice().reverse().forEach((summary)=>{
    const block = document.createElement('details')
    block.className = 'finance-period'
    block.open = !data.collapsedMonths.includes(summary.month.start)
    block.addEventListener('toggle', ()=>{
      const collapsedMonths = new Set(data.collapsedMonths)
      if(block.open) collapsedMonths.delete(summary.month.start)
      else collapsedMonths.add(summary.month.start)
      data.collapsedMonths = Array.from(collapsedMonths)
      saveJournalData()
    })
    const heading = document.createElement('summary')
    heading.className = 'finance-period-heading'
    const title = document.createElement('span')
    title.className = 'finance-month-title'
    title.textContent = parseFinanceDate(summary.month.start).toLocaleDateString(undefined, {month:'long', year:'numeric'})
    const monthRange = document.createElement('span')
    monthRange.textContent = `${formatFinanceDate(summary.month.start)} – ${formatFinanceDate(summary.month.end)}`
    const categoryTotals = document.createElement('span')
    categoryTotals.className = 'finance-month-category-totals'
    categoryTotals.textContent = `Groceries ${formatFinanceMoney(summary.categoryTotals.grocery)} · Amazon ${formatFinanceMoney(summary.categoryTotals.amazon)}`
    heading.append(title, categoryTotals, monthRange)
    block.appendChild(heading)

    const columns = document.createElement('div')
    columns.className = 'finance-columns'
    const incomeColumn = document.createElement('section')
    incomeColumn.className = 'finance-column'
    const incomeHeading = document.createElement('h3')
    incomeHeading.textContent = 'Income'
    incomeColumn.appendChild(incomeHeading)
    const incomeTotal = document.createElement('div')
    incomeTotal.className = 'finance-column-total'
    const incomeLabel = document.createElement('span')
    incomeLabel.textContent = 'Earned'
    const incomeValue = document.createElement('strong')
    incomeValue.textContent = formatFinanceMoney(summary.income)
    incomeTotal.append(incomeLabel, incomeValue)
    incomeColumn.appendChild(incomeTotal)
    summary.paychecks.slice().reverse().forEach((paycheck)=>{
      const paycheckSection = document.createElement('details')
      paycheckSection.className = 'finance-paycheck'
      paycheckSection.open = !data.collapsedPayPeriods.includes(paycheck.payday)
      paycheckSection.addEventListener('toggle', ()=>{
        const collapsedPayPeriods = new Set(data.collapsedPayPeriods)
        if(paycheckSection.open) collapsedPayPeriods.delete(paycheck.payday)
        else collapsedPayPeriods.add(paycheck.payday)
        data.collapsedPayPeriods = Array.from(collapsedPayPeriods)
        saveJournalData()
      })
      const paycheckHeading = document.createElement('span')
      paycheckHeading.className = 'finance-paycheck-heading'
      const paydayLabel = document.createElement('strong')
      paydayLabel.textContent = `Payday ${formatFinanceDate(paycheck.payday, {weekday:'short', month:'short', day:'numeric'})}`
      const shiftRange = document.createElement('span')
      shiftRange.textContent = `Shifts ${formatFinanceDate(paycheck.start)} – ${formatFinanceDate(paycheck.end)}`
      paycheckHeading.append(paydayLabel, shiftRange)
      const paycheckTotal = document.createElement('span')
      paycheckTotal.className = 'finance-paycheck-total'
      paycheckTotal.textContent = `Paycheck total: ${formatFinanceMoney(paycheck.income)}`
      const paycheckSummary = document.createElement('summary')
      paycheckSummary.className = 'finance-paycheck-summary'
      paycheckSummary.append(paycheckHeading, paycheckTotal)
      paycheckSection.appendChild(paycheckSummary)
      paycheckSection.appendChild(renderFinanceWorkForm(paycheck))
      const workList = document.createElement('div')
      workList.className = 'finance-entries'
      sortFinanceEntriesNewestFirst(paycheck.workEntries).forEach((entry)=>{
        const row = document.createElement('div')
        row.className = 'finance-entry'
        const details = document.createElement('span')
        details.className = 'finance-entry-description'
        const extras = [entry.stats ? `stats +${FINANCE_STAT_HOURS}h` : '', entry.holiday ? 'holiday ×2' : ''].filter(Boolean)
        const timeRange = entry.startTime && entry.endTime ? ` · ${formatFinanceTime(entry.startTime)}–${formatFinanceTime(entry.endTime)}` : ''
        details.textContent = `${formatFinanceDate(entry.date)} · ${entry.hours}h${timeRange}${extras.length ? ` · ${extras.join(' · ')}` : ''}`
        const earned = document.createElement('strong')
        earned.textContent = formatFinanceMoney(financeEntryEarnings(entry))
        const remove = document.createElement('button')
        remove.type = 'button'
        remove.className = 'finance-remove'
        remove.textContent = '×'
        remove.title = 'Delete work day'
        remove.setAttribute('aria-label', 'Delete work day')
        remove.addEventListener('click', ()=>{
          data.workEntries = data.workEntries.filter((item)=>item.id!==entry.id)
          saveJournalData()
          render()
        })
        row.append(details, earned, remove)
        workList.appendChild(row)
      })
      paycheckSection.appendChild(workList)
      incomeColumn.appendChild(paycheckSection)
    })

    const spendingColumn = document.createElement('section')
    spendingColumn.className = 'finance-column'
    const spendingHeading = document.createElement('h3')
    spendingHeading.textContent = 'Spending'
    spendingColumn.appendChild(spendingHeading)
    const spendingTotal = document.createElement('div')
    spendingTotal.className = 'finance-column-total'
    const spendingLabel = document.createElement('span')
    spendingLabel.textContent = 'Debits'
    const spendingValue = document.createElement('strong')
    spendingValue.textContent = formatFinanceMoney(summary.spending)
    spendingTotal.append(spendingLabel, spendingValue)
    spendingColumn.appendChild(spendingTotal)
    const categoryButtons = document.createElement('div')
    categoryButtons.className = 'finance-category-buttons'
    const expenseForm = document.createElement('div')
    expenseForm.className = 'finance-expense-form-container'
    FINANCE_EXPENSE_CATEGORIES.forEach((category)=>{
      const button = document.createElement('button')
      button.type = 'button'
      button.className = `finance-category-button finance-category-${category.color}`
      button.textContent = category.label
      button.addEventListener('click', ()=>{
        expenseForm.replaceChildren(renderFinanceExpenseForm(category, summary.month))
      })
      categoryButtons.appendChild(button)
    })
    spendingColumn.append(categoryButtons, expenseForm)
    const expenseList = document.createElement('div')
    expenseList.className = 'finance-entries'
    sortFinanceEntriesNewestFirst(summary.expenses).forEach((entry)=>{
      const category = FINANCE_EXPENSE_CATEGORIES.find((item)=>item.id===entry.category)
      const row = document.createElement('div')
      row.className = `finance-entry finance-expense-row finance-expense-${category.color}${entry.voided ? ' finance-voided' : ''}`
      const details = document.createElement('span')
      details.className = 'finance-entry-description'
      details.textContent = `${formatFinanceDate(entry.date)} · ${entry.text || category.label}${entry.voided ? ' · voided' : ''}`
      row.appendChild(details)
      if(entry.category==='amazon' || entry.category==='living'){
        const checkLabel = document.createElement('label')
        checkLabel.className = 'finance-expense-check'
        const checkbox = document.createElement('input')
        checkbox.type = 'checkbox'
        checkbox.checked = entry.voided
        checkbox.setAttribute('aria-label', `Void ${category.label.toLowerCase()} expense`)
        const checkText = document.createElement('span')
        checkText.textContent = 'Void'
        checkbox.addEventListener('change', ()=>{
          entry.voided = checkbox.checked
          saveJournalData()
          render()
        })
        checkLabel.append(checkbox, checkText)
        row.appendChild(checkLabel)
      }
      const amount = document.createElement('strong')
      amount.textContent = formatFinanceMoney(entry.amount)
      row.appendChild(amount)
      const remove = document.createElement('button')
      remove.type = 'button'
      remove.className = 'finance-remove'
      remove.textContent = '×'
      remove.title = 'Delete expense'
      remove.setAttribute('aria-label', 'Delete expense')
      remove.addEventListener('click', ()=>{
        data.expenses = data.expenses.filter((item)=>item.id!==entry.id)
        saveJournalData()
        render()
      })
      row.appendChild(remove)
      expenseList.appendChild(row)
    })
    spendingColumn.appendChild(expenseList)
    columns.append(incomeColumn, spendingColumn)
    block.appendChild(columns)
    const endingBalance = document.createElement('div')
    endingBalance.className = 'finance-period-balance'
    const endingLabel = document.createElement('span')
    endingLabel.textContent = 'Balance after month'
    const endingValue = document.createElement('strong')
    endingValue.textContent = formatFinanceMoney(summary.endBalance)
    endingBalance.append(endingLabel, endingValue)
    block.appendChild(endingBalance)
    view.appendChild(block)
  })
}

function makeCarbsItemBar(item, options = {}){
  const bar = document.createElement('div')
  bar.className = `carb-item-bar${item.value === 1 ? ' carb-item-bar-tiny' : ''}`
  bar.style.minWidth = `${CARBS_BASE_PX + (item.value - 1) * CARBS_POINT_PX}px`
  bar.style.background = carbsColorInfo(item.color).hex
  bar.title = `${item.name} (${item.value})`
  const label = document.createElement('span')
  label.className = 'carb-item-bar-label'
  label.textContent = `${item.name} (${item.value})`
  bar.appendChild(label)
  return bar
}

function renderCarbsTopList(){
  const wrap = document.createElement('div')
  wrap.className = 'carbs-top'

  const produceCol = document.createElement('div')
  produceCol.className = 'carbs-top-col carbs-top-produce'
  const starchCol = document.createElement('div')
  starchCol.className = 'carbs-top-col carbs-top-starch'

  const picking = carbsData.entries.find((entry)=>entry.id===carbsPickingEntryId) || null

  const sortedItems = [...carbsData.items].sort((a, b)=>a.value - b.value)
  sortedItems.forEach((item)=>{
    const col = item.group === 'produce' ? produceCol : starchCol
    const row = document.createElement('div')
    row.className = 'carb-item-row'
    row.appendChild(makeCarbsItemBar(item))
    if(picking){
      row.classList.add('carb-item-row-pickable')
      row.addEventListener('click', ()=>{ addItemToCarbsEntry(picking, item) })
    }
    const press = attachLongPress(row, ()=>{
      if(confirm(`Delete "${item.name}"?`)) deleteCarbsItem(item.id)
    })
    row.addEventListener('click', ()=>{ press.consume() })
    col.appendChild(row)
  })

  const addBtn = document.createElement('button')
  addBtn.type = 'button'
  addBtn.className = 'carb-add-item-btn'
  addBtn.textContent = '+'
  addBtn.title = 'Add food items'
  addBtn.addEventListener('click', openCarbItemDialog)

  wrap.appendChild(produceCol)
  wrap.appendChild(starchCol)
  const addWrap = document.createElement('div')
  addWrap.className = 'carb-add-item-wrap'
  addWrap.appendChild(addBtn)
  wrap.appendChild(addWrap)
  return wrap
}

function renderCarbsEntryLine(entry, group, schedulable = false){
  const line = document.createElement('div')
  line.className = `carb-entry-line carb-entry-line-${group}`
  const list = group === 'produce' ? entry.produce : entry.starch
  const isSchedulingThisEntry = schedulable && carbsSchedulingEntryId === entry.id
  list.forEach((itemId, index)=>{
    const item = carbsItemById(itemId)
    if(!item) return
    const bar = makeCarbsItemBar(item)
    bar.classList.add('carb-entry-chip')
    if(isSchedulingThisEntry){
      if(carbsSchedulingSelectedItemId === itemId) bar.classList.add('selected')
      bar.title = `${item.name} (${item.value}) — click to select for scheduling`
      bar.addEventListener('click', ()=>{ selectCarbsScheduleItem(itemId) })
    }else{
      bar.title = `${item.name} (${item.value}) — click to remove`
      bar.addEventListener('click', ()=>{ removeItemFromCarbsEntryAt(entry, group, index) })
    }
    line.appendChild(bar)
  })
  const sum = document.createElement('span')
  sum.className = 'carb-entry-line-sum'
  sum.textContent = String(carbsSumForList(list))
  line.appendChild(sum)
  return line
}

function renderCarbsTimescale(entry){
  if(!Array.isArray(entry.schedule)) entry.schedule = []
  const wrap = document.createElement('div')
  wrap.className = 'carb-timescale'
  for(let hour = CARBS_SCHEDULE_START_HOUR; hour <= CARBS_SCHEDULE_END_HOUR; hour++){
    const col = document.createElement('div')
    col.className = 'carb-timescale-hour'

    const label = document.createElement('span')
    label.className = 'carb-timescale-hour-label'
    label.textContent = formatCarbsHour(hour)
    col.appendChild(label)

    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = `carb-timescale-hour-btn${carbsSchedulingSelectedItemId ? ' can-assign' : ''}`
    btn.title = 'Assign selected item to this hour'
    btn.addEventListener('click', ()=>assignCarbsScheduleHour(entry, hour))
    col.appendChild(btn)

    const chipsWrap = document.createElement('div')
    chipsWrap.className = 'carb-timescale-chips'
    entry.schedule.filter((slot)=>slot.hour===hour).forEach((slot)=>{
      const item = carbsItemById(slot.itemId)
      if(!item) return
      const chip = document.createElement('span')
      chip.className = 'carb-schedule-chip'
      chip.style.background = carbsColorInfo(item.color).hex
      chip.textContent = item.name
      chip.title = `${item.name} — click to remove`
      chip.addEventListener('click', ()=>removeCarbsScheduleItem(entry, slot.id))
      chipsWrap.appendChild(chip)
    })
    col.appendChild(chipsWrap)
    wrap.appendChild(col)
  }
  return wrap
}

function renderCarbsEntryCard(entry){
  const card = document.createElement('div')
  card.className = 'carb-entry-card'

  const controls = document.createElement('div')
  controls.className = 'carb-entry-controls'

  const pickBtn = document.createElement('button')
  pickBtn.type = 'button'
  const isPicking = carbsPickingEntryId === entry.id
  pickBtn.className = `carb-entry-pick-btn${isPicking ? ' active' : ''}`
  pickBtn.textContent = isPicking ? '✓' : '+'
  pickBtn.title = isPicking ? 'Done adding items' : 'Add items to this entry'
  pickBtn.addEventListener('click', ()=>{
    carbsPickingEntryId = isPicking ? null : entry.id
    if(!isPicking){ carbsSchedulingEntryId = null; carbsSchedulingSelectedItemId = null }
    render()
  })
  controls.appendChild(pickBtn)

  const scheduleBtn = document.createElement('button')
  scheduleBtn.type = 'button'
  const isScheduling = carbsSchedulingEntryId === entry.id
  scheduleBtn.className = `carb-entry-schedule-btn${isScheduling ? ' active' : ''}`
  scheduleBtn.textContent = '🕐'
  scheduleBtn.title = isScheduling ? 'Done scheduling' : 'Assign items to time slots'
  scheduleBtn.addEventListener('click', ()=>toggleCarbsScheduling(entry))
  controls.appendChild(scheduleBtn)

  const templateBtn = document.createElement('button')
  templateBtn.type = 'button'
  templateBtn.className = 'carb-entry-template-btn'
  templateBtn.textContent = 'Save as template'
  templateBtn.addEventListener('click', ()=>saveCarbsEntryAsTemplate(entry))
  controls.appendChild(templateBtn)

  const deleteBtn = document.createElement('button')
  deleteBtn.type = 'button'
  deleteBtn.className = 'carb-entry-delete-btn danger'
  deleteBtn.textContent = '×'
  deleteBtn.title = 'Delete entry'
  deleteBtn.addEventListener('click', ()=>{
    if(confirm('Delete this entry?')) deleteCarbsEntry(entry.id)
  })
  controls.appendChild(deleteBtn)

  card.appendChild(controls)
  card.appendChild(renderCarbsEntryLine(entry, 'produce', true))
  card.appendChild(renderCarbsEntryLine(entry, 'starch', true))

  const total = document.createElement('div')
  total.className = 'carb-entry-total'
  total.textContent = `Total: ${carbsEntryTotal(entry)} / ${carbsData.target}`
  card.appendChild(total)

  card.appendChild(renderCarbsTimescale(entry))

  return card
}

function renderCarbsTemplateCard(template){
  const card = document.createElement('div')
  card.className = 'carb-template-card'

  const title = document.createElement('div')
  title.className = 'carb-template-name'
  title.textContent = template.name
  card.appendChild(title)

  card.appendChild(renderCarbsEntryLine(template, 'produce'))
  card.appendChild(renderCarbsEntryLine(template, 'starch'))

  const total = document.createElement('div')
  total.className = 'carb-entry-total'
  total.textContent = `Total: ${carbsEntryTotal(template)}`
  card.appendChild(total)

  const controls = document.createElement('div')
  controls.className = 'carb-entry-controls'

  const useBtn = document.createElement('button')
  useBtn.type = 'button'
  useBtn.className = 'carb-entry-template-btn'
  useBtn.textContent = 'Use'
  useBtn.addEventListener('click', ()=>useCarbsTemplate(template))
  controls.appendChild(useBtn)

  const deleteBtn = document.createElement('button')
  deleteBtn.type = 'button'
  deleteBtn.className = 'carb-entry-delete-btn danger'
  deleteBtn.textContent = '×'
  deleteBtn.title = 'Delete template'
  deleteBtn.addEventListener('click', ()=>{
    if(confirm(`Delete template "${template.name}"?`)) deleteCarbsTemplate(template.id)
  })
  controls.appendChild(deleteBtn)

  card.appendChild(controls)
  return card
}

function renderCarbsPage(){
  const view = document.createElement('div')
  view.className = 'carbs-view'

  view.appendChild(renderCarbsTopList())

  const newEntryBtn = document.createElement('button')
  newEntryBtn.type = 'button'
  newEntryBtn.className = 'carb-new-entry-btn'
  newEntryBtn.textContent = '+ New Entry'
  newEntryBtn.addEventListener('click', addCarbsEntry)
  const newEntryWrap = document.createElement('div')
  newEntryWrap.className = 'carb-new-entry-wrap'
  newEntryWrap.appendChild(newEntryBtn)
  view.appendChild(newEntryWrap)

  const entriesWrap = document.createElement('div')
  entriesWrap.className = 'carb-entries-wrap'
  carbsData.entries.forEach((entry)=>{ entriesWrap.appendChild(renderCarbsEntryCard(entry)) })
  view.appendChild(entriesWrap)

  if(carbsData.templates.length){
    const templatesHeading = document.createElement('h2')
    templatesHeading.className = 'page-heading carb-templates-heading'
    templatesHeading.textContent = 'Templates'
    view.appendChild(templatesHeading)
    const templatesWrap = document.createElement('div')
    templatesWrap.className = 'carb-templates-wrap'
    carbsData.templates.forEach((tpl)=>{ templatesWrap.appendChild(renderCarbsTemplateCard(tpl)) })
    view.appendChild(templatesWrap)
  }

  sections.appendChild(view)
}

async function loadAvailableAudioFiles(){
  audioFilesLoading = true
  audioFilesError = ''
  try{
    const response = await fetch(AUDIO_FILES_API_URL, {headers:{Accept:'application/vnd.github+json'}})
    if(!response.ok) throw new Error(`GitHub returned ${response.status}`)
    const files = await response.json()
    if(!Array.isArray(files)) throw new Error('The audio folder listing was not available')
    availableAudioFiles = files
      .filter((file)=>file && file.type==='file' && typeof file.name==='string' && /\.mp3$/i.test(file.name))
      .map((file)=>file.name)
      .sort((a, b)=>a.localeCompare(b))
    audioFilesLoaded = true
  }catch(error){
    console.error('Failed to load MP3 files from the audio folder', error)
    audioFilesError = `Could not load MP3s from the audio folder (${error.message}). Add files to the repository's audio folder, then refresh.`
  }finally{
    audioFilesLoading = false
    if(currentPageId===AUDIO_PAGE_ID) render()
  }
}
function audioFileUrl(filename){
  return new URL(`audio/${encodeURIComponent(filename)}`, window.location.href).href
}
function playAudioItem(item){
  if(!item.filename){
    const status = document.getElementById('audio-page-status')
    if(status) status.textContent = `Choose an MP3 for "${item.title}" in its settings before playing.`
    return
  }
  if(activeAudioItemId===item.id){
    audioPlayer.pause()
    audioPlayer.removeAttribute('src')
    audioPlayer.load()
    activeAudioItemId = ''
    render()
    return
  }
  activeAudioItemId = item.id
  audioPlayer.src = audioFileUrl(item.filename)
  audioPlayer.setAttribute('aria-label', `${item.title} audio player`)
  const status = document.getElementById('audio-page-status')
  if(status) status.textContent = `Playing ${item.title}`
  sections.querySelectorAll('.audio-item-button').forEach((button)=>{
    button.classList.toggle('selected', button.dataset.audioItemId===item.id)
  })
  audioPlayer.play().catch((error)=>{
    if(error.name==='AbortError') return
    console.error(`Failed to play audio file "${item.filename}"`, error)
    if(status) status.textContent = `Could not play ${item.filename}. Check that the file exists in the audio folder.`
  })
}
function updateAudioItemMetadata(item, title, filename){
  const filenameChanged = item.filename!==filename
  item.title = title
  item.filename = filename
  if(activeAudioItemId!==item.id) return
  audioPlayer.setAttribute('aria-label', `${title} audio player`)
  if(!filename){
    audioPlayer.pause()
    audioPlayer.removeAttribute('src')
    audioPlayer.load()
    activeAudioItemId = ''
    return
  }
  if(filenameChanged){
    const wasPlaying = !audioPlayer.paused
    audioPlayer.src = audioFileUrl(filename)
    if(wasPlaying) audioPlayer.play().catch((error)=>{
      if(error.name!=='AbortError') console.error(`Failed to play audio file "${filename}"`, error)
    })
  }
}
function populateAudioItemFileOptions(item){
  audioItemFileSelectEl.replaceChildren()
  const placeholder = document.createElement('option')
  placeholder.value = ''
  placeholder.textContent = 'No MP3 selected'
  audioItemFileSelectEl.appendChild(placeholder)
  const filenames = [item.filename, ...availableAudioFiles.filter((filename)=>filename!==item.filename)].filter(Boolean)
  filenames.forEach((filename)=>{
    const option = document.createElement('option')
    option.value = filename
    option.textContent = filename
    audioItemFileSelectEl.appendChild(option)
  })
  audioItemFileSelectEl.value = item.filename
}
function deleteAudioItem(itemId){
  audioItems = audioItems.filter((item)=>item.id!==itemId)
  if(activeAudioItemId===itemId){
    audioPlayer.pause()
    audioPlayer.removeAttribute('src')
    audioPlayer.load()
    activeAudioItemId = ''
  }
  saveAudioItems()
  render()
}
function openAudioScript(item){
  audioScriptItemId = item.id
  audioScriptTitleEl.textContent = `${item.title} script`
  audioItemTitleInputEl.value = item.title
  populateAudioItemFileOptions(item)
  audioScriptEditorEl.replaceChildren()
  const segments = item.scriptSegments || [
    {type:'original', text:item.script || ''},
    ...(item.scriptEdits ? [{type:'addition', text:`\n${item.scriptEdits}`} ] : [])
  ]
  segments.forEach((segment)=>{
    const span = document.createElement('span')
    span.className = segment.type==='addition' ? 'audio-script-addition' : 'audio-script-original'
    span.textContent = segment.text
    audioScriptEditorEl.appendChild(span)
  })
  if(!audioScriptEditorEl.childNodes.length){
    const original = document.createElement('span')
    original.className = 'audio-script-original'
    original.textContent = item.script || ''
    audioScriptEditorEl.appendChild(original)
  }
  audioScriptEditorEl.contentEditable = 'true'
  audioScriptOverlayEl.classList.remove('hidden')
  audioScriptOverlayEl.setAttribute('aria-hidden', 'false')
  audioScriptCloseBtn.focus()
}
function closeAudioScript(){
  audioScriptItemId = ''
  audioScriptOverlayEl.classList.add('hidden')
  audioScriptOverlayEl.setAttribute('aria-hidden', 'true')
}
function saveAudioScript(){
  const item = audioItems.find((audioItem)=>audioItem.id===audioScriptItemId)
  if(!item) return
  const title = audioItemTitleInputEl.value.trim()
  const filename = audioItemFileSelectEl.value
  if(!title || (filename && !availableAudioFiles.includes(filename) && filename!==item.filename)) return
  updateAudioItemMetadata(item, title, filename)
  const segments = []
  function collectSegments(node, inheritedType='original'){
    if(node.nodeType===Node.TEXT_NODE){
      if(node.nodeValue) appendAudioScriptSegment(segments, inheritedType, node.nodeValue)
      return
    }
    if(node.nodeType!==Node.ELEMENT_NODE) return
    const type = node.classList.contains('audio-script-addition') ? 'addition'
      : node.classList.contains('audio-script-original') ? 'original'
      : inheritedType
    Array.from(node.childNodes).forEach((child)=>collectSegments(child, type))
  }
  Array.from(audioScriptEditorEl.childNodes).forEach((node)=>collectSegments(node))
  item.scriptSegments = segments
  item.scriptEdits = segments.filter((segment)=>segment.type==='addition').map((segment)=>segment.text).join('')
  saveAudioItems()
  closeAudioScript()
  render()
}
function appendAudioScriptSegment(segments, type, text){
  const previous = segments[segments.length - 1]
  if(previous && previous.type===type) previous.text += text
  else segments.push({type, text})
}
function getAudioScriptSegments(){
  const segments = []
  function collect(node, inheritedType='original'){
    if(node.nodeType===Node.TEXT_NODE){
      if(node.nodeValue) appendAudioScriptSegment(segments, inheritedType, node.nodeValue)
      return
    }
    if(node.nodeType!==Node.ELEMENT_NODE) return
    const type = node.classList.contains('audio-script-addition') ? 'addition'
      : node.classList.contains('audio-script-original') ? 'original'
      : inheritedType
    Array.from(node.childNodes).forEach((child)=>collect(child, type))
  }
  Array.from(audioScriptEditorEl.childNodes).forEach((child)=>collect(child))
  return segments
}
function getAudioScriptTextNodes(){
  const nodes = []
  const walker = document.createTreeWalker(audioScriptEditorEl, NodeFilter.SHOW_TEXT)
  let node
  let offset = 0
  while((node = walker.nextNode())){
    nodes.push({
      node,
      start:offset,
      end:offset + node.nodeValue.length,
      isAddition:!!node.parentElement.closest('.audio-script-addition')
    })
    offset += node.nodeValue.length
  }
  return nodes
}
function getAudioScriptSelectionOffsets(selection){
  if(!selection.rangeCount || !audioScriptEditorEl.contains(selection.anchorNode) || !audioScriptEditorEl.contains(selection.focusNode)) return null
  function offsetFor(node, offset){
    const range = document.createRange()
    range.selectNodeContents(audioScriptEditorEl)
    range.setEnd(node, offset)
    return range.toString().length
  }
  const anchor = offsetFor(selection.anchorNode, selection.anchorOffset)
  const focus = offsetFor(selection.focusNode, selection.focusOffset)
  return {start:Math.min(anchor, focus), end:Math.max(anchor, focus)}
}
function getAudioScriptRangeAtOffset(offset){
  const range = document.createRange()
  const nodes = getAudioScriptTextNodes()
  const target = Math.max(0, Math.min(offset, audioScriptEditorEl.textContent.length))
  const entry = nodes.find((candidate)=>target>=candidate.start && target<=candidate.end)
  if(entry){
    range.setStart(entry.node, target - entry.start)
  }else{
    range.selectNodeContents(audioScriptEditorEl)
    range.collapse(false)
  }
  range.collapse(true)
  return range
}
function audioScriptRangeIsAdditions(start, end){
  if(start===end) return false
  const entries = getAudioScriptTextNodes().filter((entry)=>entry.end>start && entry.start<end)
  return entries.length>0 &&
    entries.every((entry)=>entry.isAddition) &&
    entries.reduce((total, entry)=>total + Math.max(0, Math.min(end, entry.end) - Math.max(start, entry.start)), 0)===end-start
}
function prepareAudioScriptInsertion(){
  const selection = window.getSelection()
  if(!selection || !selection.rangeCount) return
  let range = selection.getRangeAt(0)
  const offsets = getAudioScriptSelectionOffsets(selection)
  if(!offsets) return
  if(range.collapsed && range.startContainer.parentElement?.closest('.audio-script-addition')) return
  if(!range.collapsed && audioScriptRangeIsAdditions(offsets.start, offsets.end)) return

  const insertionOffset = offsets.start
  const nextSegments = []
  const insertionSegment = {type:'addition', text:''}
  let position = 0
  let inserted = false
  getAudioScriptSegments().forEach((segment)=>{
    const segmentEnd = position + segment.text.length
    if(!inserted && segment.type==='original' && insertionOffset>=position && insertionOffset<=segmentEnd){
      const splitAt = insertionOffset - position
      if(splitAt) appendAudioScriptSegment(nextSegments, 'original', segment.text.slice(0, splitAt))
      nextSegments.push(insertionSegment)
      if(splitAt<segment.text.length) appendAudioScriptSegment(nextSegments, 'original', segment.text.slice(splitAt))
      inserted = true
    }else{
      appendAudioScriptSegment(nextSegments, segment.type, segment.text)
    }
    position = segmentEnd
  })
  if(!inserted) nextSegments.push(insertionSegment)
  audioScriptEditorEl.replaceChildren()
  let insertionTextNode = null
  nextSegments.forEach((segment)=>{
    const span = document.createElement('span')
    span.className = segment.type==='addition' ? 'audio-script-addition' : 'audio-script-original'
    if(segment===insertionSegment){
      insertionTextNode = document.createTextNode('')
      span.appendChild(insertionTextNode)
      if(segment.text) span.appendChild(document.createTextNode(segment.text))
    }else span.textContent = segment.text
    audioScriptEditorEl.appendChild(span)
  })
  range = document.createRange()
  range.setStart(insertionTextNode, 0)
  range.collapse(true)
  selection.removeAllRanges()
  selection.addRange(range)
}
function audioScriptDeletionRange(inputType, start){
  const text = audioScriptEditorEl.textContent
  if(inputType==='deleteContentBackward' || inputType==='deleteWordBackward' || inputType==='deleteSoftLineBackward' || inputType==='deleteHardLineBackward'){
    const prefix = text.slice(0, start)
    if(inputType==='deleteWordBackward'){
      const match = prefix.match(/\s*\S+\s*$/)
      return {start:match ? start - match[0].length : Math.max(0, start - 1), end:start}
    }
    if(inputType==='deleteSoftLineBackward' || inputType==='deleteHardLineBackward') return {start:Math.max(prefix.lastIndexOf('\n') + 1, start - 1), end:start}
    return {start:Math.max(0, start - 1), end:start}
  }
  const suffix = text.slice(start)
  if(inputType==='deleteWordForward'){
    const match = suffix.match(/^\s*\S+\s*/)
    return {start, end:match ? start + match[0].length : Math.min(text.length, start + 1)}
  }
  if(inputType==='deleteSoftLineForward' || inputType==='deleteHardLineForward'){
    const lineEnd = text.indexOf('\n', start)
    return {start, end:lineEnd<0 ? Math.min(text.length, start + 1) : Math.max(start + 1, lineEnd)}
  }
  return {start, end:Math.min(text.length, start + 1)}
}
function allowAudioScriptDeletion(inputType){
  const selection = window.getSelection()
  if(!selection || !selection.rangeCount) return false
  const offsets = getAudioScriptSelectionOffsets(selection)
  if(!offsets) return false
  const deletion = offsets.start===offsets.end ? audioScriptDeletionRange(inputType, offsets.start) : offsets
  return audioScriptRangeIsAdditions(deletion.start, deletion.end)
}
audioScriptEditorEl.addEventListener('beforeinput', (event)=>{
  if(['insertText','insertParagraph','insertLineBreak','insertFromPaste','insertFromDrop','insertReplacementText'].includes(event.inputType)){
    prepareAudioScriptInsertion()
  }else if(event.inputType.startsWith('delete')){
    if(!allowAudioScriptDeletion(event.inputType)) event.preventDefault()
  }
})
audioScriptSaveBtn.addEventListener('click', saveAudioScript)
audioScriptCloseBtn.addEventListener('click', closeAudioScript)
audioScriptCancelBtn.addEventListener('click', closeAudioScript)
audioScriptOverlayEl.querySelector('.audio-script-backdrop').addEventListener('click', closeAudioScript)
document.addEventListener('keydown', (event)=>{
  if(event.key==='Escape' && !audioScriptOverlayEl.classList.contains('hidden')) closeAudioScript()
})
function renderAudioPage(){
  const view = document.createElement('div')
  view.className = 'audio-view'

  const toolbar = document.createElement('div')
  toolbar.className = 'audio-toolbar-row'
  const heading = document.createElement('h2')
  heading.className = 'page-heading'
  heading.textContent = AUDIO_PAGE_TITLE
  toolbar.appendChild(heading)

  const controls = document.createElement('div')
  controls.className = 'audio-page-controls'
  const addButton = document.createElement('button')
  addButton.type = 'button'
  addButton.className = 'audio-add-button'
  addButton.textContent = '+'
  addButton.title = 'Add an audio item'
  addButton.setAttribute('aria-label', 'Add an audio item')
  addButton.addEventListener('click', ()=>{
    audioItemFormOpen = !audioItemFormOpen
    render()
  })
  controls.appendChild(addButton)

  const refreshButton = document.createElement('button')
  refreshButton.type = 'button'
  refreshButton.className = 'audio-refresh-button'
  refreshButton.textContent = audioFilesLoading ? 'Refreshing...' : 'Refresh MP3s'
  refreshButton.disabled = audioFilesLoading
  refreshButton.addEventListener('click', ()=>{
    audioFilesLoaded = false
    loadAvailableAudioFiles()
    render()
  })
  controls.appendChild(refreshButton)
  toolbar.appendChild(controls)

  if(audioItemFormOpen){
    const form = document.createElement('form')
    form.className = 'audio-item-form audio-item-form-inline'
    const fileLabel = document.createElement('label')
    fileLabel.textContent = 'MP3 file'
    const fileSelect = document.createElement('select')
    fileSelect.setAttribute('aria-label', 'MP3 file')
    const placeholder = document.createElement('option')
    placeholder.value = ''
    placeholder.textContent = 'No MP3 selected (optional)'
    fileSelect.appendChild(placeholder)
    availableAudioFiles.forEach((filename)=>{
      const option = document.createElement('option')
      option.value = filename
      option.textContent = filename
      fileSelect.appendChild(option)
    })
    fileLabel.appendChild(fileSelect)

    const titleLabel = document.createElement('label')
    titleLabel.textContent = 'Button title'
    const titleInput = document.createElement('input')
    titleInput.type = 'text'
    titleInput.required = true
    titleInput.maxLength = 120
    titleInput.placeholder = 'Title to show on the play button'
    titleLabel.appendChild(titleInput)

    const scriptLabel = document.createElement('label')
    scriptLabel.textContent = 'Script (optional)'
    const scriptInput = document.createElement('textarea')
    scriptInput.className = 'audio-item-script-input'
    scriptInput.rows = 3
    scriptInput.maxLength = 20000
    scriptInput.placeholder = 'Paste the original yoga guide script'
    scriptLabel.appendChild(scriptInput)

    let titleWasEdited = false
    titleInput.addEventListener('input', ()=>{ titleWasEdited = true })
    fileSelect.addEventListener('change', ()=>{
      if(!titleWasEdited) titleInput.value = fileSelect.value.replace(/\.mp3$/i, '')
    })

    const formActions = document.createElement('div')
    formActions.className = 'audio-form-actions'
    const saveButton = document.createElement('button')
    saveButton.type = 'submit'
    saveButton.textContent = 'Add item'
    saveButton.disabled = false
    formActions.appendChild(saveButton)
    const cancelButton = document.createElement('button')
    cancelButton.type = 'button'
    cancelButton.textContent = 'Cancel'
    cancelButton.addEventListener('click', ()=>{
      audioItemFormOpen = false
      render()
    })
    formActions.appendChild(cancelButton)
    form.append(fileLabel, titleLabel, scriptLabel, formActions)
    form.addEventListener('submit', (event)=>{
      event.preventDefault()
      const filename = fileSelect.value
      const title = titleInput.value.trim()
      if((filename && !availableAudioFiles.includes(filename)) || !title) return
      audioItems.push({id: uid(), filename, title, script: scriptInput.value, scriptEdits: ''})
      saveAudioItems()
      audioItemFormOpen = false
      render()
    })
    toolbar.appendChild(form)
  }

  if(activeAudioItemId && audioItems.some((item)=>item.id===activeAudioItemId)){
    const playerWrap = document.createElement('div')
    playerWrap.className = 'audio-now-playing'
    const playingItem = audioItems.find((item)=>item.id===activeAudioItemId)
    const playingTitle = document.createElement('span')
    playingTitle.className = 'audio-now-playing-title'
    playingTitle.textContent = playingItem.title
    playerWrap.append(playingTitle, audioPlayer)
    toolbar.appendChild(playerWrap)
  }
  view.appendChild(toolbar)

  const status = document.createElement('p')
  status.id = 'audio-page-status'
  status.className = `audio-page-status${audioFilesError ? ' error' : ''}`
  status.setAttribute('role', 'status')
  status.setAttribute('aria-live', 'polite')
  if(audioFilesLoading){
    status.textContent = 'Loading MP3s from the audio folder...'
  }else if(audioFilesError){
    status.textContent = audioFilesError
  }else if(!availableAudioFiles.length){
    status.textContent = 'No MP3 files found. Add MP3s to the audio folder in the repository, then select Refresh MP3s.'
  }else{
    status.textContent = `${availableAudioFiles.length} MP3${availableAudioFiles.length===1 ? '' : 's'} available`
  }
  view.appendChild(status)

  const list = document.createElement('div')
  list.className = 'audio-item-list'
  audioItems.forEach((item)=>{
    const row = document.createElement('div')
    row.className = 'audio-item-row'
    const button = document.createElement('button')
    button.type = 'button'
    button.className = `audio-item-button${activeAudioItemId===item.id ? ' selected' : ''}`
    button.textContent = item.title
    button.title = 'Click to play; right-click for script and settings; hold right-click for 2 seconds to delete'
    button.dataset.audioItemId = item.id
    button.addEventListener('click', (event)=>{
      if(event.button===0) playAudioItem(item)
    })
    button.addEventListener('pointerdown', (event)=>{
      if(event.button!==2) return
      suppressAudioMusicContextMenuUntil = Date.now() + 5000
      event.preventDefault()
      if(audioItemRightPress) clearTimeout(audioItemRightPress.timer)
      const press = {itemId:item.id, timer:null}
      audioItemRightPress = press
      press.timer = setTimeout(()=>{
        if(audioItemRightPress!==press) return
        audioItemRightPress = null
        deleteAudioItem(item.id)
      }, 2000)
    })
    button.addEventListener('contextmenu', (event)=>event.preventDefault(), true)
    row.appendChild(button)
    list.appendChild(row)
  })
  view.appendChild(list)

  sections.appendChild(view)
  if(!audioFilesLoaded && !audioFilesLoading && !audioFilesError) loadAvailableAudioFiles()
}

document.addEventListener('pointerup', (event)=>{
  if(event.button!==2 || !audioItemRightPress) return
  const press = audioItemRightPress
  clearTimeout(press.timer)
  audioItemRightPress = null
  const item = audioItems.find((audioItem)=>audioItem.id===press.itemId)
  if(item){
    suppressAudioMusicContextMenuUntil = Date.now() + 1500
    openAudioScript(item)
  }
})
document.addEventListener('pointercancel', ()=>{
  if(!audioItemRightPress) return
  clearTimeout(audioItemRightPress.timer)
  audioItemRightPress = null
})
window.addEventListener('contextmenu', (event)=>{
  const target = event.target instanceof Element ? event.target : null
  const targetIsAudioOrMusicItem = target && (target.closest('.audio-item-button') || (isMusicPage(currentPageId) && target.closest('.item')))
  if(!targetIsAudioOrMusicItem && Date.now()>=suppressAudioMusicContextMenuUntil) return
  suppressAudioMusicContextMenuUntil = 0
  event.preventDefault()
  event.stopImmediatePropagation()
}, true)

let carbItemDialogSelectedColor = 'red'
function openCarbItemDialog(){
  if(!carbItemDialogEl) return
  carbItemDialogSelectedColor = 'red'
  renderCarbItemDialogContents()
  carbItemDialogEl.classList.remove('hidden')
  carbItemDialogEl.setAttribute('aria-hidden', 'false')
}
function closeCarbItemDialog(){
  if(!carbItemDialogEl) return
  carbItemDialogEl.classList.add('hidden')
  carbItemDialogEl.setAttribute('aria-hidden', 'true')
}
function renderCarbItemDialogContents(){
  if(!carbColorPickerEl || !carbValueRowsEl) return
  carbColorPickerEl.innerHTML = ''
  CARBS_COLORS.forEach((color)=>{
    const label = document.createElement('label')
    label.className = 'carb-color-option'
    const input = document.createElement('input')
    input.type = 'radio'
    input.name = 'carb-color'
    input.value = color.id
    input.checked = carbItemDialogSelectedColor === color.id
    input.addEventListener('change', ()=>{ carbItemDialogSelectedColor = color.id })
    const swatch = document.createElement('span')
    swatch.className = 'carb-color-swatch'
    swatch.style.background = color.hex
    const text = document.createElement('span')
    text.textContent = color.label
    label.appendChild(input)
    label.appendChild(swatch)
    label.appendChild(text)
    carbColorPickerEl.appendChild(label)
  })

  carbValueRowsEl.innerHTML = ''
  for(let value = 1; value <= 6; value++){
    const row = document.createElement('div')
    row.className = 'carb-value-row'
    const numberLabel = document.createElement('span')
    numberLabel.className = 'carb-value-row-number'
    numberLabel.textContent = String(value)
    const input = document.createElement('input')
    input.type = 'text'
    input.className = 'carb-value-row-input'
    input.placeholder = 'Item name'
    input.dataset.value = String(value)
    row.appendChild(numberLabel)
    row.appendChild(input)
    carbValueRowsEl.appendChild(row)
  }
}
if(carbItemSaveBtn){
  carbItemSaveBtn.addEventListener('click', ()=>{
    const inputs = carbValueRowsEl ? [...carbValueRowsEl.querySelectorAll('.carb-value-row-input')] : []
    inputs.forEach((input)=>{
      const value = Number(input.dataset.value)
      addCarbsItem(input.value, carbItemDialogSelectedColor, value)
    })
    closeCarbItemDialog()
    render()
  })
}
if(carbItemCancelBtn) carbItemCancelBtn.addEventListener('click', closeCarbItemDialog)
if(carbItemDialogEl){
  const backdrop = carbItemDialogEl.querySelector('.hold-dialog-backdrop')
  if(backdrop) backdrop.addEventListener('click', closeCarbItemDialog)
}
if(gymNoteSaveBtn) gymNoteSaveBtn.addEventListener('click', saveGymItemNote)
if(gymNoteCancelBtn) gymNoteCancelBtn.addEventListener('click', closeGymItemNote)
if(gymNoteDialogEl){
  const backdrop = gymNoteDialogEl.querySelector('.hold-dialog-backdrop')
  if(backdrop) backdrop.addEventListener('click', closeGymItemNote)
}
function playAlarmBeep(){
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const beepTones = [880, 1100, 880, 1100, 880]
    let offset = 0
    beepTones.forEach((freq)=>{
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0.4, ctx.currentTime + offset)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.35)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(ctx.currentTime + offset)
      osc.stop(ctx.currentTime + offset + 0.35)
      offset += 0.38
    })
    setTimeout(()=>{ try{ ctx.close() }catch(e){} }, (offset + 0.5) * 1000)
  }catch(e){}
}
function saveNotebookState(){
  if(!noteTextareaEl) return
  const cursorPos = noteTextareaEl.selectionStart ?? noteTextareaEl.value.length
  localStorage.setItem(NOTEBOOK_TEXT_KEY, noteTextareaEl.value)
  localStorage.setItem(NOTEBOOK_SCROLL_KEY, String(noteTextareaEl.scrollTop || 0))
  localStorage.setItem(NOTEBOOK_CURSOR_KEY, String(cursorPos))
}
function resizeNotebook(){
  if(!noteTextareaEl || !notePanelEl || notePanelEl.classList.contains('hidden')) return
  const lineHeight = parseFloat(window.getComputedStyle(noteTextareaEl).lineHeight) || 22
  noteTextareaEl.style.height = '0px'
  noteTextareaEl.style.minHeight = '0px'
  const contentHeight = noteTextareaEl.scrollHeight
  noteTextareaEl.style.minHeight = ''
  const minHeight = parseFloat(window.getComputedStyle(noteTextareaEl).minHeight) || 0
  noteTextareaEl.style.height = `${Math.max(minHeight, contentHeight + lineHeight * 3)}px`
}
function loadNotebookState(){
  if(!noteTextareaEl) return
  noteTextareaEl.value = localStorage.getItem(NOTEBOOK_TEXT_KEY) || ''
  resizeNotebook()
  const savedScroll = Number(localStorage.getItem(NOTEBOOK_SCROLL_KEY) || '0')
  const savedCursor = Number(localStorage.getItem(NOTEBOOK_CURSOR_KEY) || '0')
  const safeCursor = Number.isFinite(savedCursor) ? Math.max(0, Math.min(savedCursor, noteTextareaEl.value.length)) : noteTextareaEl.value.length
  if(Number.isFinite(savedScroll)) {
    requestAnimationFrame(()=>{
      noteTextareaEl.scrollTop = savedScroll
      requestAnimationFrame(()=>{
        noteTextareaEl.focus()
        noteTextareaEl.setSelectionRange(safeCursor, safeCursor)
      })
    })
  } else {
    requestAnimationFrame(()=>{
      noteTextareaEl.focus()
      noteTextareaEl.setSelectionRange(safeCursor, safeCursor)
    })
  }
}
function openNotebook(){
  if(!notePanelEl || !noteTextareaEl) return
  notePanelEl.classList.remove('hidden')
  notePanelEl.setAttribute('aria-hidden', 'false')
  loadNotebookState()
}
function closeNotebook(){
  if(!notePanelEl || !noteTextareaEl) return
  saveNotebookState()
  notePanelEl.classList.add('hidden')
  notePanelEl.setAttribute('aria-hidden', 'true')
}
function showTimerToast(message){
  const existing = document.getElementById('timer-toast')
  if(existing) existing.remove()
  const toast = document.createElement('div')
  toast.id = 'timer-toast'
  toast.textContent = `⏰ ${message}`
  Object.assign(toast.style, {
    position: 'fixed',
    top: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#ffcc00',
    color: '#1a1a1a',
    fontWeight: 'bold',
    fontSize: '1.1rem',
    padding: '14px 28px',
    borderRadius: '8px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
    zIndex: '99999',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  })
  toast.addEventListener('click', ()=>toast.remove())
  document.body.appendChild(toast)
  setTimeout(()=>{ if(toast.parentNode) toast.remove() }, 15000)
}
async function notifyTimerDone(message){
  playAlarmBeep()
  showTimerToast(message)
  if(!('Notification' in window)) return
  if(Notification.permission === 'default'){
    try{ await Notification.requestPermission() }catch(e){}
  }
  if(Notification.permission !== 'granted') return
  if(swRegistration){
    try{
      await swRegistration.showNotification(message, {
        icon: 'https://ryanmgreen96.github.io/YoutubeQue2/favicon.ico',
        requireInteraction: true
      })
      return
    }catch(e){}
  }
  try{ new Notification(message) }catch(e){}
}
async function startTimerFromPrompt(){
  const currentTime = new Date().toLocaleTimeString([], {hour: 'numeric', minute: '2-digit'})
  const timeInput = prompt(`Set alarm for what time? (e.g. 6:50pm, 8:30am, 14:00)\nIt is currently ${currentTime}`, '')
  if(timeInput === null) return
  const totalSeconds = parseAlarmTime(timeInput)
  if(!totalSeconds){
    alert('Enter a time like 6:50pm, 8:30am, or 14:00')
    return
  }

  const alarmAt = new Date(Date.now() + totalSeconds * 1000)
  const alarmTimeStr = alarmAt.toLocaleTimeString([], {hour: 'numeric', minute: '2-digit'})
  const labelInput = prompt(`Alarm label (optional)\nAlarm will fire at ${alarmTimeStr}`, 'Alarm')
  if(labelInput === null) return
  const label = (labelInput || '').trim() || 'Alarm'

  if(activeTimerHandle) clearTimer()
  activeTimerLabel = label
  activeTimerEndsAt = Date.now() + (totalSeconds * 1000)

  if('Notification' in window && Notification.permission === 'default'){
    try{ await Notification.requestPermission() }catch(e){ }
  }

  activeTimerHandle = setTimeout(()=>{
    activeTimerHandle = null
    activeTimerEndsAt = 0
    const finalLabel = activeTimerLabel || 'Alarm'
    activeTimerLabel = ''
    renderThemeSwitcher()
    notifyTimerDone(finalLabel)
  }, totalSeconds * 1000)

  renderThemeSwitcher()
}
function getScrollKey(pageId, tabId){
  return `${normalizePageId(pageId)}::${normalizeTabId(tabId)}`
}
function loadCurrentPageId(){
  const stored = localStorage.getItem(CURRENT_PAGE_KEY) || 'home'
  return stored === 'home' || pages.some(page=>page.id===stored) ? stored : 'home'
}
function saveCurrentPageId(){ localStorage.setItem(CURRENT_PAGE_KEY, currentPageId || 'home') }
function saveScrollPositionForCurrentView(){
  if(!sections) return
  const key = getScrollKey(currentPageId, getActiveTabId(currentPageId))
  scrollPositions[key] = Math.max(0, Math.round(sections.scrollTop || 0))
  saveScrollPositions()
}
function restoreScrollPositionForCurrentView(){
  if(!sections) return
  const key = getScrollKey(currentPageId, getActiveTabId(currentPageId))
  const next = Number(scrollPositions[key])
  sections.scrollTop = Number.isFinite(next) ? next : 0
  requestAnimationFrame(()=>{
    sections.scrollTop = Number.isFinite(next) ? next : 0
  })
}
function markLastViewedItem(itemId){
  if(!itemId) return
  const key = getScrollKey(currentPageId, getActiveTabId(currentPageId))
  lastViewedItems[key] = itemId
  saveLastViewedItems()
  render()
}
function createFeatureShortcutButton(shortcut){
  const button = document.createElement('button')
  button.type = 'button'
  const isSelected = shortcut.id==='pdf' ? pdfModeOpen : normalizePageId(currentPageId)===shortcut.pageId
  button.className = `theme-cycle-btn ${shortcut.id}-btn${isSelected ? ' selected' : ''}`
  button.title = `Open ${shortcut.title} page. Hold to change its icon or position.`
  button.setAttribute('aria-label', shortcut.title)
  if(shortcut.iconUrl){
    const icon = document.createElement('img')
    icon.className = 'theme-shortcut-icon-image'
    icon.src = shortcut.iconUrl
    icon.alt = ''
    icon.addEventListener('error', ()=>{
      icon.remove()
      button.textContent = shortcut.glyph
    }, {once:true})
    button.appendChild(icon)
  }else{
    button.textContent = shortcut.glyph
  }

  const hold = attachLongPress(button, ()=>{
    featureShortcutEditId = shortcut.id
    renderThemeSwitcher()
  })
  button.addEventListener('click', ()=>{
    if(hold.consume()) return
    if((shortcut.id==='gym' || shortcut.id==='music') && editMode && selectedItemIds.size){
      moveSelectedItemsToPage(shortcut.pageId)
      return
    }
    if(shortcut.id==='pdf'){
      togglePdfMode()
      return
    }
    setCurrentPage(shortcut.pageId)
  })
  return button
}
function moveFeatureShortcut(shortcutId, delta){
  const index = featureShortcuts.findIndex((shortcut)=>shortcut.id===shortcutId)
  const nextIndex = index + delta
  if(index<0 || nextIndex<0 || nextIndex>=featureShortcuts.length) return
  const [shortcut] = featureShortcuts.splice(index, 1)
  featureShortcuts.splice(nextIndex, 0, shortcut)
  saveFeatureShortcuts()
  renderThemeSwitcher()
}
function renderThemeSwitcher(){
  if(!themeSwitcherEl) return
  const theme = THEMES[activeThemeIndex] || THEMES[0]
  themeSwitcherEl.innerHTML = ''

  featureShortcuts.forEach((shortcut)=>{
    themeSwitcherEl.appendChild(createFeatureShortcutButton(shortcut))
  })

  const createButton = document.createElement('button')
  createButton.type = 'button'
  createButton.className = `theme-cycle-btn movie-btn${createMode ? ' selected' : ''}`
  createButton.title = createMode ? 'Return to links' : 'Open create workspace'
  createButton.setAttribute('aria-label', createButton.title)
  createButton.setAttribute('aria-pressed', String(createMode))
  createButton.textContent = '🎬'
  createButton.addEventListener('click', ()=>{
    createMode = !createMode
    document.body.classList.toggle('mobile-page-open', createMode)
    featureShortcutEditId = ''
    renderThemeSwitcher()
    renderLeftNav()
    render()
  })
  themeSwitcherEl.appendChild(createButton)

  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'theme-cycle-btn'
  btn.title = `Theme: ${theme.name}. Click to cycle.`
  btn.textContent = 'T'
  btn.addEventListener('click', cycleTheme)

  themeSwitcherEl.appendChild(btn)

  const timerBtn = document.createElement('button')
  timerBtn.type = 'button'
  timerBtn.className = `theme-cycle-btn timer-btn${activeTimerHandle ? ' selected' : ''}`
  const remainingSeconds = activeTimerEndsAt ? Math.max(0, Math.ceil((activeTimerEndsAt - Date.now()) / 1000)) : 0
  const alarmTimeStr = activeTimerEndsAt
    ? new Date(activeTimerEndsAt).toLocaleTimeString([], {hour: 'numeric', minute: '2-digit'})
    : ''
  timerBtn.title = activeTimerHandle
    ? `Alarm set for ${alarmTimeStr} (${formatTimerSeconds(remainingSeconds)} away). Click to change.`
    : 'Set alarm'
  timerBtn.textContent = '⏰'
  timerBtn.addEventListener('click', startTimerFromPrompt)
  themeSwitcherEl.appendChild(timerBtn)

  const selectedShortcut = featureShortcuts.find((shortcut)=>shortcut.id===featureShortcutEditId)
  if(selectedShortcut){
    const editor = document.createElement('div')
    editor.className = 'theme-shortcut-editor'
    const heading = document.createElement('strong')
    heading.textContent = `Edit ${selectedShortcut.title} icon`
    const iconLabel = document.createElement('label')
    iconLabel.textContent = 'Icon'
    const iconInput = document.createElement('input')
    iconInput.type = 'text'
    iconInput.value = selectedShortcut.iconUrl || ''
    iconInput.placeholder = 'Icon URL or domain'
    iconInput.title = 'Paste an image URL or website/domain to use its favicon'
    iconInput.setAttribute('aria-label', `${selectedShortcut.title} icon URL or domain`)
    iconLabel.appendChild(iconInput)
    const upButton = document.createElement('button')
    upButton.type = 'button'
    upButton.textContent = '↑'
    upButton.title = 'Move up'
    upButton.disabled = featureShortcuts[0]===selectedShortcut
    upButton.addEventListener('click', ()=>moveFeatureShortcut(selectedShortcut.id, -1))
    const downButton = document.createElement('button')
    downButton.type = 'button'
    downButton.textContent = '↓'
    downButton.title = 'Move down'
    downButton.disabled = featureShortcuts[featureShortcuts.length - 1]===selectedShortcut
    downButton.addEventListener('click', ()=>moveFeatureShortcut(selectedShortcut.id, 1))
    const saveButton = document.createElement('button')
    saveButton.type = 'button'
    saveButton.textContent = 'Save icon'
    saveButton.addEventListener('click', ()=>{
      const iconValue = iconInput.value.trim()
      const iconUrl = normalizeIconChoice(iconValue)
      if(iconValue && !iconUrl){
        alert('Enter a valid image URL or website/domain.')
        return
      }
      selectedShortcut.iconUrl = iconUrl
      saveFeatureShortcuts()
      renderThemeSwitcher()
    })
    const closeButton = document.createElement('button')
    closeButton.type = 'button'
    closeButton.className = 'theme-shortcut-editor-close'
    closeButton.textContent = '×'
    closeButton.title = 'Close'
    closeButton.addEventListener('click', ()=>{
      featureShortcutEditId = ''
      renderThemeSwitcher()
    })
    editor.append(heading, iconLabel, upButton, downButton, saveButton, closeButton)
    themeSwitcherEl.appendChild(editor)
  }
}
function loadPages(){
  try{
    const stored = JSON.parse(localStorage.getItem(PAGE_KEY)||'[]')
    if(!Array.isArray(stored)) return []
    return stored
      .filter(page=>page && page.id && page.title)
      .map((page)=>{
        const playlistUrl = normalizePlaylistUrl(page.randomPlaylistUrl || '')
        const randomShuffledItems = Array.isArray(page.randomShuffledItems)
          ? page.randomShuffledItems
              .filter((item)=>item && typeof item.url === 'string')
              .map((item)=>(
                {
                  url: item.url,
                  title: (typeof item.title === 'string' ? item.title : '').trim() || item.url
                }
              ))
          : []
        const parsedIndex = Number(page.randomCurrentIndex)
        const randomCurrentIndex = Number.isInteger(parsedIndex) && parsedIndex >= -1
          ? Math.min(parsedIndex, randomShuffledItems.length)
          : 0
        const parsedRangeStart = Number(page.randomRangeStart)
        const parsedRangeEnd = Number(page.randomRangeEnd)
        return {
          ...page,
          randomPlaylistUrl: playlistUrl,
          isRandom: !!page.isRandom && !!playlistUrl,
          randomShuffledItems: !!page.isRandom && !!playlistUrl ? randomShuffledItems : [],
          randomCurrentIndex,
          randomNeedsShuffle: !!page.isRandom && !!playlistUrl ? (!!page.randomNeedsShuffle || !randomShuffledItems.length) : true,
          randomRangeStart: Number.isInteger(parsedRangeStart) && parsedRangeStart > 0 ? parsedRangeStart : 1,
          randomRangeEnd: Number.isInteger(parsedRangeEnd) && parsedRangeEnd > 0 ? parsedRangeEnd : 0,
          randomReverse: !!page.randomReverse,
          randomOrder: !!page.randomOrder
        }
      })
  }catch(e){return[]}
}
function savePages(){ localStorage.setItem(PAGE_KEY, JSON.stringify(pages)) }
function loadCreatePages(){
  try{
    const stored = JSON.parse(localStorage.getItem(CREATE_PAGES_KEY) || '[]')
    if(!Array.isArray(stored)) return []
    return stored
      .filter(page=>page && typeof page.id==='string' && page.id && typeof page.title==='string' && page.title.trim() && Array.isArray(page.tabs))
      .map(page=>{
        const tabs = page.tabs
          .filter(tab=>tab && typeof tab.id==='string' && tab.id && typeof tab.title==='string' && tab.title.trim())
          .map(tab=>({
            ...tab,
            id:tab.id,
            title:tab.title.trim(),
            kind:tab.kind==='film' ? 'film' : 'new',
            filmTitle:typeof tab.filmTitle==='string' ? tab.filmTitle : '',
            filmUrl:typeof tab.filmUrl==='string' ? tab.filmUrl : '',
            bookmarks:Array.isArray(tab.bookmarks)
              ? tab.bookmarks
                  .filter(bookmark=>bookmark && Number.isFinite(Number(bookmark.time)) && Number(bookmark.time)>=0)
                  .map(bookmark=>({
                    id:typeof bookmark.id==='string' && bookmark.id ? bookmark.id : uid(),
                    time:Number(bookmark.time),
                    thumbnail:typeof bookmark.thumbnail==='string' && bookmark.thumbnail.startsWith('data:image/jpeg;base64,') ? bookmark.thumbnail : ''
                  }))
              : []
          }))
        const activeTabId = tabs.some(tab=>tab.id===page.activeTabId) ? page.activeTabId : (tabs[0] ? tabs[0].id : '')
        return {...page, title:page.title.trim(), tabs, activeTabId}
      })
      .filter(page=>page.tabs.length)
  }catch(error){
    console.error('Failed to load create pages from browser storage', error)
    return []
  }
}
function saveCreatePages(){ localStorage.setItem(CREATE_PAGES_KEY, JSON.stringify(createPages)) }
function loadPageTabs(){
  try{
    const parsed = JSON.parse(localStorage.getItem(PAGE_TABS_KEY)||'{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  }catch(e){ return {} }
}
function savePageTabs(){ localStorage.setItem(PAGE_TABS_KEY, JSON.stringify(pageTabs)) }
function loadActiveTabs(){
  try{
    const parsed = JSON.parse(localStorage.getItem(ACTIVE_TAB_KEY)||'{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  }catch(e){ return {} }
}
function saveActiveTabs(){ localStorage.setItem(ACTIVE_TAB_KEY, JSON.stringify(activeTabs)) }
function loadPageTitleFilters(){
  try{
    const parsed = JSON.parse(localStorage.getItem(PAGE_TITLE_FILTERS_KEY)||'{}')
    if(!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const result = {}
    Object.keys(parsed).forEach(pid=>{
      if(!Array.isArray(parsed[pid])) return
      result[pid] = parsed[pid]
        .map(item=>typeof item==='string' ? item.trim() : '')
        .filter(Boolean)
    })
    return result
  }catch(e){ return {} }
}
function savePageTitleFilters(){ localStorage.setItem(PAGE_TITLE_FILTERS_KEY, JSON.stringify(pageTitleFilters)) }
function getSavedLinkIdentity(value){
  const raw = (value || '').trim()
  if(!raw) return ''

  try{
    const parsed = new URL(raw)
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase()
    const pathname = parsed.pathname || ''

    if(host === 'youtu.be'){
      const shortId = pathname.replace(/^\/+/, '').split('/')[0]
      if(shortId) return `youtube:${shortId}`
    }

    if(host === 'youtube.com' || host.endsWith('.youtube.com')){
      if(pathname === '/watch' || pathname.startsWith('/watch/')){
        const videoId = parsed.searchParams.get('v') || ''
        if(videoId) return `youtube:${videoId}`
      }

      if(pathname.startsWith('/shorts/')){
        const parts = pathname.split('/').filter(Boolean)
        const shortId = parts[1] || ''
        if(shortId) return `youtube:${shortId}`
      }
    }

    const normalized = parsed.toString().replace(/\/$/, '')
    return normalized || raw.toLowerCase()
  }catch(e){
    return raw.toLowerCase()
  }
}
function getSavedLinkOrderIndex(link){
  const direct = Number(link && link.orderIndex)
  if(Number.isInteger(direct) && direct >= 0) return direct
  const fallback = Number(link && link.position)
  return Number.isInteger(fallback) && fallback >= 0 ? fallback : 0
}
function sortSavedLinks(links){
  return Array.isArray(links) ? links.slice() : []
}
function loadSavedLinks(){
  try{
    const parsed = JSON.parse(localStorage.getItem(SAVED_LINKS_APP_KEY)||'[]')
    if(!Array.isArray(parsed)) return []

    const deduped = []
    const seen = new Set()

    parsed.forEach((item)=>{
      if(!item || !item.url) return
      const key = getSavedLinkIdentity(item.url)
      if(!key || seen.has(key)) return
      seen.add(key)
      const orderIndex = Number.isInteger(Number(item.orderIndex)) && Number(item.orderIndex) >= 0
        ? Number(item.orderIndex)
        : (Number.isInteger(Number(item.position)) && Number(item.position) >= 0 ? Number(item.position) : deduped.length)
      deduped.push({ ...item, orderIndex })
    })

    return sortSavedLinks(deduped)
  }catch(e){ return [] }
}
function saveSavedLinks(){ localStorage.setItem(SAVED_LINKS_APP_KEY, JSON.stringify(savedLinks)) }
function loadSavedShelves(){
  try{
    const parsed = JSON.parse(localStorage.getItem(SAVED_SHELVES_KEY) || '[]')
    if(!Array.isArray(parsed)) return []
    return parsed
      .filter((shelf)=>shelf && shelf.id)
      .map((shelf)=>(
        {
          id: shelf.id,
          title: (typeof shelf.title==='string' && shelf.title.trim()) ? shelf.title.trim() : 'Saved list',
          itemIds: Array.isArray(shelf.itemIds) ? shelf.itemIds.filter((id)=>typeof id==='string' && id.trim()) : [],
          collapsed: !!shelf.collapsed
        }
      ))
  }catch(e){ return [] }
}
function saveSavedShelves(){ localStorage.setItem(SAVED_SHELVES_KEY, JSON.stringify(savedShelves)) }
function loadSavedPageIds(){
  try{
    const parsed = JSON.parse(localStorage.getItem(SAVED_PAGES_KEY) || '[]')
    if(!Array.isArray(parsed)) return []
    return Array.from(new Set(parsed.filter((id)=>typeof id === 'string' && id.trim()).map((id)=>id.trim())))
  }catch(e){ return [] }
}
function saveSavedPageIds(){ localStorage.setItem(SAVED_PAGES_KEY, JSON.stringify(savedPageIds)) }
function loadTabChronoSort(){
  try{
    const parsed = JSON.parse(localStorage.getItem(TAB_CHRONO_SORT_KEY) || '{}')
    if(!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const next = {}
    Object.keys(parsed).forEach((key)=>{
      next[key] = parsed[key] === 'asc' ? 'asc' : 'desc'
    })
    return next
  }catch(e){ return {} }
}
function saveTabChronoSort(){ localStorage.setItem(TAB_CHRONO_SORT_KEY, JSON.stringify(tabChronoSort)) }
function loadTabThumbnailsHidden(){
  try{
    const parsed = JSON.parse(localStorage.getItem(TAB_THUMBNAILS_HIDDEN_KEY) || '{}')
    if(!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return Object.fromEntries(Object.entries(parsed).filter(([, hidden])=>hidden === true))
  }catch(e){ return {} }
}
function saveTabThumbnailsHidden(){ localStorage.setItem(TAB_THUMBNAILS_HIDDEN_KEY, JSON.stringify(tabThumbnailsHidden)) }
function loadHomeOldHidden(){
  const raw = localStorage.getItem(HOME_OLD_HIDDEN_KEY)
  return raw === null ? true : raw === '1' || raw === 'true'
}
function saveHomeOldHidden(){ localStorage.setItem(HOME_OLD_HIDDEN_KEY, homeOldHidden ? '1' : '0') }
function loadGymOldHidden(){
  const raw = localStorage.getItem(GYM_OLD_HIDDEN_KEY)
  return raw === null ? true : raw === '1' || raw === 'true'
}
function saveGymOldHidden(){ localStorage.setItem(GYM_OLD_HIDDEN_KEY, gymOldHidden ? '1' : '0') }
function loadGymChannels(){
  try{
    const parsed = JSON.parse(localStorage.getItem(GYM_CHANNELS_KEY) || '[]')
    return Array.isArray(parsed) ? parsed.map((value)=>String(value).trim().toLowerCase()).filter(Boolean) : []
  }catch(e){ return [] }
}
function saveGymChannels(){
  gymChannels = Array.from(new Set(gymChannels.map((value)=>String(value).trim().toLowerCase()).filter(Boolean)))
  localStorage.setItem(GYM_CHANNELS_KEY, JSON.stringify(gymChannels))
  try{ chrome.storage.local.set({[GYM_CHANNELS_KEY]: gymChannels}) }catch(e){ }
  window.dispatchEvent(new CustomEvent('ytqueue-gym-channels-changed', {detail: gymChannels}))
}
function normalizeChannelName(value){
  const raw = String(value || '').trim().toLowerCase()
  if(!raw) return ''
  try{
    const parsed = new URL(raw.startsWith('http') ? raw : `https://youtube.com/${raw.replace(/^\/+/, '')}`)
    const pathPart = parsed.pathname.split('/').filter(Boolean)
    if(pathPart[0] === '@') return pathPart[1] || ''
    if(pathPart[0] && ['@', 'channel', 'c', 'user'].includes(pathPart[0])) return pathPart[1] || ''
    if(pathPart[0] && pathPart[0].startsWith('@')) return pathPart[0].slice(1)
  }catch(e){ }
  return raw.replace(/^@/, '').replace(/^youtube\.com\//, '').replace(/^\/+/, '').split('/')[0]
}
function channelAliases(value){
  const raw = String(value || '').trim().toLowerCase()
  const aliases = new Set()
  const normalized = normalizeChannelName(raw)
  if(normalized) aliases.add(normalized)
  const handleMatch = raw.match(/(?:^|\/)@([^\s/?#|]+)/)
  if(handleMatch) aliases.add(handleMatch[1])
  const pathMatch = raw.match(/\/(?:channel|c|user)\/([^\s/?#|]+)/)
  if(pathMatch) aliases.add(pathMatch[1])
  return Array.from(aliases)
}
function itemMatchesGymChannel(item){
  const channels = channelAliases(item && (item.channelName || item.channelHandle))
  return channels.some((channel)=>gymChannels.some((entry)=>{
    const configured = normalizeChannelName(entry)
    return channel === configured || channel.includes(configured) || configured.includes(channel)
  }))
}
function toggleGymOldHidden(){
  gymOldHidden = !gymOldHidden
  saveGymOldHidden()
  render()
}
function moveGymItemToOld(item){
  if(!item) return
  item.gymOld = true
  save()
  render()
}
function openGymItemNote(item){
  if(!gymNoteDialogEl || !gymNoteTextareaEl) return
  gymNoteItemId = item.id
  gymNoteTextareaEl.value = item.note || ''
  gymNoteDialogEl.classList.remove('hidden')
  gymNoteDialogEl.setAttribute('aria-hidden', 'false')
  gymNoteTextareaEl.focus()
}
function closeGymItemNote(){
  gymNoteItemId = null
  if(!gymNoteDialogEl) return
  gymNoteDialogEl.classList.add('hidden')
  gymNoteDialogEl.setAttribute('aria-hidden', 'true')
}
function saveGymItemNote(){
  const item = items.find((entry)=>entry.id===gymNoteItemId)
  if(!item || !gymNoteTextareaEl) return
  item.note = gymNoteTextareaEl.value
  save()
  closeGymItemNote()
  render()
}
function configureGymChannels(){
  const input = prompt('Gym channels, separated by commas. Paste a channel URL, @handle, or exact channel name.', gymChannels.join(', '))
  if(input===null) return
  gymChannels = input.split(',').map((value)=>value.trim()).filter(Boolean)
  saveGymChannels()
  items.forEach((item)=>{
    if(itemMatchesGymChannel(item) && normalizePageId(item.pageId)==='home'){
      item.pageId = GYM_PAGE_ID
      item.tabId = 'default'
    }
  })
  save()
  render()
}
function ensureSavedShelvesIntegrity(){
  const validIds = new Set(savedLinks.map((link)=>link.id))
  let changed = false

  savedShelves = savedShelves
    .filter((shelf)=>shelf && shelf.id)
    .map((shelf)=>{
      const nextIds = (Array.isArray(shelf.itemIds) ? shelf.itemIds : []).filter((id)=>validIds.has(id))
      if(nextIds.length !== (Array.isArray(shelf.itemIds) ? shelf.itemIds.length : 0)) changed = true
      return {
        ...shelf,
        title: (typeof shelf.title==='string' && shelf.title.trim()) ? shelf.title.trim() : 'Saved list',
        itemIds: nextIds,
        collapsed: !!shelf.collapsed
      }
    })

  if(activeShelfAssignId && !savedShelves.some((shelf)=>shelf.id===activeShelfAssignId)){
    activeShelfAssignId = ''
    changed = true
  }

  if(changed) saveSavedShelves()
}
function createSavedShelf(){
  const nextNumber = savedShelves.length + 1
  const shelf = {
    id: uid(),
    title: `List ${nextNumber}`,
    itemIds: [],
    collapsed: false
  }
  savedShelves.push(shelf)
  activeShelfAssignId = shelf.id
  saveSavedShelves()
  renderSavedLinks()
}
function isSavedLinkShelved(linkId){
  return savedShelves.some((shelf)=>Array.isArray(shelf.itemIds) && shelf.itemIds.includes(linkId))
}
function toggleSavedLinkInShelf(shelfId, linkId){
  const shelf = savedShelves.find((entry)=>entry.id===shelfId)
  if(!shelf) return
  if(!Array.isArray(shelf.itemIds)) shelf.itemIds = []
  if(shelf.itemIds.includes(linkId)) shelf.itemIds = shelf.itemIds.filter((id)=>id!==linkId)
  else shelf.itemIds.push(linkId)
  saveSavedShelves()
  renderSavedLinks()
}
function toggleSavedShelfCollapsed(shelfId){
  const shelf = savedShelves.find((entry)=>entry.id===shelfId)
  if(!shelf) return
  shelf.collapsed = !shelf.collapsed
  saveSavedShelves()
  renderSavedLinks()
}
function toggleSavedShelfAssignMode(shelfId){
  activeShelfAssignId = activeShelfAssignId===shelfId ? '' : shelfId
  renderSavedLinks()
}
function toggleHomeOldHidden(){
  homeOldHidden = !homeOldHidden
  saveHomeOldHidden()
  render()
}
function isSavedPage(pageId){
  const pid = normalizePageId(pageId)
  return savedPageIds.includes(pid)
}
function getSavedPages(){
  return pages.filter((page)=>!isProtectedPage(page.id) && isSavedPage(page.id))
}
function toggleSavedPage(pageId){
  const pid = normalizePageId(pageId)
  if(isProtectedPage(pid)) return
  if(savedPageIds.includes(pid)) savedPageIds = savedPageIds.filter((id)=>id!==pid)
  else savedPageIds.push(pid)
  saveSavedPageIds()
  renderLeftNav()
}
function toggleSavedPagesPanel(){
  savedPagesPanelOpen = !savedPagesPanelOpen
  if(savedPagesPanelOpen) savedPagesAssignMode = false
  renderLeftNav()
}
function toggleSavedPagesAssignMode(){
  savedPagesAssignMode = !savedPagesAssignMode
  if(savedPagesAssignMode) savedPagesPanelOpen = false
  renderLeftNav()
}
function syncSavedPagesButton(){
  if(!savedPagesBtn) return
  savedPagesBtn.classList.toggle('selected', savedPagesPanelOpen)
  savedPagesBtn.classList.toggle('assigning', savedPagesAssignMode)
  savedPagesBtn.title = savedPagesAssignMode
    ? 'Pin-page mode ON (left-click pages to pin)'
    : (savedPagesPanelOpen ? 'Close saved pages list' : 'Open saved pages list')
}
function getTabChronoSortOrder(pageId, tabId){
  const key = getScrollKey(pageId, tabId)
  return tabChronoSort[key] === 'asc' ? 'asc' : 'desc'
}
function areTabThumbnailsHidden(pageId, tabId){
  return tabThumbnailsHidden[getScrollKey(pageId, tabId)] === true
}
function toggleTabThumbnailsHidden(pageId, tabId){
  const key = getScrollKey(pageId, tabId)
  if(tabThumbnailsHidden[key]) delete tabThumbnailsHidden[key]
  else tabThumbnailsHidden[key] = true
  saveTabThumbnailsHidden()
  render()
}
function setTabChronoSortOrder(pageId, tabId, order){
  const key = getScrollKey(pageId, tabId)
  tabChronoSort[key] = order === 'asc' ? 'asc' : 'desc'
  saveTabChronoSort()
  render()
}
function removeTabChronoSortForTab(pageId, tabId){
  const key = getScrollKey(pageId, tabId)
  if(!tabChronoSort[key]) return
  delete tabChronoSort[key]
  saveTabChronoSort()
}
function removeTabThumbnailsHiddenForTab(pageId, tabId){
  const key = getScrollKey(pageId, tabId)
  if(!tabThumbnailsHidden[key]) return
  delete tabThumbnailsHidden[key]
  saveTabThumbnailsHidden()
}
function removeTabChronoSortForPage(pageId){
  const prefix = `${normalizePageId(pageId)}::`
  let changed = false
  Object.keys(tabChronoSort).forEach((key)=>{
    if(!key.startsWith(prefix)) return
    delete tabChronoSort[key]
    changed = true
  })
  if(changed) saveTabChronoSort()
}
function removeTabThumbnailsHiddenForPage(pageId){
  const prefix = `${normalizePageId(pageId)}::`
  let changed = false
  Object.keys(tabThumbnailsHidden).forEach((key)=>{
    if(!key.startsWith(prefix)) return
    delete tabThumbnailsHidden[key]
    changed = true
  })
  if(changed) saveTabThumbnailsHidden()
}
function promptTabChronoSort(pageId, tabId){
  const current = getTabChronoSortOrder(pageId, tabId)
  const currentLabel = current === 'asc' ? 'Oldest first' : 'Newest first'
  const choice = prompt(
    `Chronological order for this tab\nCurrent: ${currentLabel}\n\nType:\n1 = Newest at top\n2 = Oldest at top`,
    current === 'asc' ? '2' : '1'
  )
  if(choice===null) return
  const next = choice.trim().toLowerCase()
  if(next==='1' || next==='newest' || next==='new'){
    setTabChronoSortOrder(pageId, tabId, 'desc')
    logChronoDebugForTab(pageId, tabId, 'clock-set-newest')
    maybeEnrichChronologicalMetadataForTab(pageId, tabId)
    return
  }
  if(next==='2' || next==='oldest' || next==='old'){
    setTabChronoSortOrder(pageId, tabId, 'asc')
    logChronoDebugForTab(pageId, tabId, 'clock-set-oldest')
    maybeEnrichChronologicalMetadataForTab(pageId, tabId)
  }
}
function isChronoDebugEnabled(){
  return localStorage.getItem('ytDebugChrono') === '1'
}
function logChronoDebugForTab(pageId, tabId, reason){
  if(!isChronoDebugEnabled()) return

  const pid = normalizePageId(pageId)
  const tid = normalizeTabId(tabId)
  const order = getTabChronoSortOrder(pid, tid)
  const rows = items
    .filter((item)=>
      !isDividerItem(item) &&
      normalizePageId(item.pageId)===pid &&
      normalizeTabId(item.tabId)===tid
    )
    .map((item)=>(
      {
        id: item.id,
        title: (item.title || '').slice(0, 120),
        publishedAt: item.publishedAt || '',
        titleDateMs: parseTitleCalendarDate(item.title || ''),
        created: item.created || '',
        resolvedMs: itemChronologyMs(item),
        resolvedDate: itemChronologyMs(item) ? new Date(itemChronologyMs(item)).toISOString() : '',
        source: chronologySourceForItem(item).source,
        url: item.url || ''
      }
    ))

  rows.sort((a, b)=>order==='asc' ? (a.resolvedMs - b.resolvedMs) : (b.resolvedMs - a.resolvedMs))

  const missingPublishedAt = rows.filter((row)=>!row.publishedAt).length
  const payload = {
    reason: reason || 'debug',
    pageId: pid,
    tabId: tid,
    order,
    totalRows: rows.length,
    missingPublishedAt,
    generatedAt: new Date().toISOString(),
    rows
  }

  const text = JSON.stringify(payload, null, 2)
  console.groupCollapsed(`[chrono] ${payload.reason} page=${pid} tab=${tid} order=${order} rows=${payload.totalRows} missingPublishedAt=${payload.missingPublishedAt}`)
  console.log(text)
  console.groupEnd()
  return text
}
function normalizePublishDateValue(value){
  const raw = (value || '').trim()
  if(!raw) return ''
  const placeholders = [/^2000-01-01(?:[T\s].*)?$/i, /^2001-01-01(?:[T\s].*)?$/i, /^january 1, 2000$/i, /^jan 1, 2000$/i, /^1 january 2000$/i, /^01\s+jan\s+2000$/i, /^january 1, 2001$/i, /^jan 1, 2001$/i, /^1 january 2001$/i, /^01\s+jan\s+2001$/i]
  if(placeholders.some((pattern)=>pattern.test(raw))) return ''
  const parsed = Date.parse(raw)
  if(Number.isNaN(parsed)) return ''
  const date = new Date(parsed)
  const year = date.getUTCFullYear()
  const nowYear = new Date().getUTCFullYear()
  if(!Number.isInteger(year) || year < 2005 || year > nowYear + 1) return ''
  return date.toISOString()
}

function isGenericQueueTitle(value){
  const title = (typeof value === 'string' ? value : '').replace(/\s+/g, ' ').trim()
  return !title || /^(youtube|youtube music)(?:\s*-\s*youtube)?$/i.test(title) || /^title(?:\s*\(\d+\))?$/i.test(title) || /^youtube video\s+\S+$/i.test(title)
}

async function repairGenericYouTubeTitles(){
  const candidates = items.filter((item)=>
    !isDividerItem(item) &&
    isYouTubeUrl(item.url) &&
    isGenericQueueTitle(item.title)
  )
  if(!candidates.length) return

  let changed = false
  for(const item of candidates.slice(0, 40)){
    try{
      const payload = await requestExtensionAction('fetch-video-title', {url: item.url})
      const title = payload && typeof payload.title === 'string' ? payload.title.trim() : ''
      if(title && !isGenericQueueTitle(title)){
        item.title = title
        changed = true
      }
    }catch(e){ }
  }

  if(changed){
    save()
    renderPreservingSectionScroll()
  }
}

async function fetchVideoPublishedAt(url){
  try{
    const normalizedUrl = normalizeUrl(url)
    if(!normalizedUrl) return ''

    try{
      const payload = await requestExtensionAction('fetch-video-published-at', {url: normalizedUrl})
      const value = payload && typeof payload.publishedAt === 'string' ? payload.publishedAt : ''
      const normalized = normalizePublishDateValue(value)
      if(normalized) {
        if(isChronoDebugEnabled()) console.log('[chrono] fetchVideoPublishedAt', {url: normalizedUrl, publishedAt: normalized})
        return normalized
      }
    }catch(e){ }

    const videoId = extractVideoId(normalizedUrl)
    if(!videoId) return ''

    try{
      const feedUrl = `https://www.youtube.com/feeds/videos.xml?video_id=${encodeURIComponent(videoId)}`
      const feedRes = await fetch(feedUrl, {credentials: 'omit'})
      if(!feedRes.ok) throw new Error('feed request failed')
      const feedText = await feedRes.text()
      const match = feedText.match(/<published>([^<]+)<\/published>/i)
      if(match){
        const normalized = normalizePublishDateValue(match[1])
        if(isChronoDebugEnabled()) console.log('[chrono] fetchVideoPublishedAt fallback', {url: normalizedUrl, publishedAt: normalized || '(empty)'})
        return normalized
      }
    }catch(e){ }

    return ''
  }catch(e){ return '' }
}
function parseTitleCalendarDate(title){
  const raw = (title || '').trim()
  if(!raw) return 0

  const monthPattern = /(january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec)\.?\s+(\d{1,2})(?:st|nd|rd|th)?(?:,?\s+(\d{4}))?/i
  const monthMatch = raw.match(monthPattern)
  if(monthMatch){
    const monthToken = (monthMatch[1] || '').toLowerCase().replace('.', '')
    const day = Number(monthMatch[2] || 0)
    const explicitYear = Number(monthMatch[3] || 0)
    const monthMap = {
      jan: 0, january: 0,
      feb: 1, february: 1,
      mar: 2, march: 2,
      apr: 3, april: 3,
      may: 4,
      jun: 5, june: 5,
      jul: 6, july: 6,
      aug: 7, august: 7,
      sep: 8, sept: 8, september: 8,
      oct: 9, october: 9,
      nov: 10, november: 10,
      dec: 11, december: 11
    }
    const monthIndex = monthMap[monthToken]
    const year = Number.isInteger(explicitYear) && explicitYear > 0 ? explicitYear : new Date().getFullYear()
    if(Number.isInteger(monthIndex) && day >= 1 && day <= 31){
      const parsed = new Date(year, monthIndex, day, 12, 0, 0, 0).getTime()
      if(Number.isFinite(parsed)) return parsed
    }
  }

  const shortDash = raw.match(/\b\d{4}-\d{2}-\d{2}\b/)
  if(shortDash){
    const parsed = Date.parse(shortDash[0])
    if(!Number.isNaN(parsed)) return parsed
  }
  return 0
}
function itemChronologyMs(item){
  const publishedAt = normalizePublishDateValue(item && item.publishedAt)
  if(publishedAt){
    const published = Date.parse(publishedAt)
    if(!Number.isNaN(published)) return published
  }
  const titleDate = parseTitleCalendarDate(item && item.title)
  if(titleDate > 0) return titleDate
  const created = Date.parse((item && item.created) || '')
  if(!Number.isNaN(created)) return created
  return 0
}
async function enrichChronologicalMetadataForTab(pageId, tabId){
  const pid = normalizePageId(pageId)
  const tid = normalizeTabId(tabId)
  const candidates = items.filter((item)=>
    !isDividerItem(item) &&
    normalizePageId(item.pageId)===pid &&
    normalizeTabId(item.tabId)===tid &&
    isYouTubeUrl(item.url) &&
    !item.publishedAt
  )
  if(isChronoDebugEnabled()){
    console.log('[chrono] enrich start', {pageId: pid, tabId: tid, candidates: candidates.length})
  }
  if(!candidates.length) return

  let changed = false
  for(const item of candidates.slice(0, 40)){
    const publishedAt = await fetchVideoPublishedAt(item.url)
    if(!publishedAt) continue
    item.publishedAt = publishedAt
    changed = true
  }

  if(changed){
    save()
    renderPreservingSectionScroll()
  }
  if(isChronoDebugEnabled()){
    logChronoDebugForTab(pid, tid, changed ? 'enrich-finished-updated' : 'enrich-finished-nochange')
  }
}
function maybeEnrichChronologicalMetadataForTab(pageId, tabId){
  const pid = normalizePageId(pageId)
  const tid = normalizeTabId(tabId)
  const key = getScrollKey(pid, tid)
  if(chronoEnrichmentInFlight.has(key)) return

  const hasMissingPublishDates = items.some((item)=>
    !isDividerItem(item) &&
    normalizePageId(item.pageId)===pid &&
    normalizeTabId(item.tabId)===tid &&
    isYouTubeUrl(item.url) &&
    !item.publishedAt
  )
  if(!hasMissingPublishDates) return

  chronoEnrichmentInFlight.add(key)
  enrichChronologicalMetadataForTab(pid, tid)
    .catch(()=>{})
    .finally(()=>{ chronoEnrichmentInFlight.delete(key) })
}
async function hydrateItemChronology(item, {saveAfterChange = true} = {}){
  if(!item || !isYouTubeUrl(item.url)) return false
  if((item.publishedAt || '').trim()) return false

  try{
    const publishedAt = await fetchVideoPublishedAt(item.url)
    if(!publishedAt) return false
    item.publishedAt = publishedAt
    if(saveAfterChange) save()
    return true
  }catch(e){
    return false
  }
}
function enqueueItemChronologyHydration(item){
  if(!item || !isYouTubeUrl(item.url) || (item.publishedAt || '').trim()) return
  void hydrateItemChronology(item, {saveAfterChange: true})
}
function chronologySourceForItem(item){
  const publishedAt = normalizePublishDateValue(item && item.publishedAt)
  const publishedMs = publishedAt ? Date.parse(publishedAt) : NaN
  if(!Number.isNaN(publishedMs)) return {source:'publishedAt', ms: publishedMs, value: publishedAt}

  const titleDateMs = parseTitleCalendarDate(item && item.title)
  if(titleDateMs > 0) return {source:'titleDate', ms: titleDateMs, value: new Date(titleDateMs).toISOString()}

  const created = (item && item.created) || ''
  const createdMs = Date.parse(created)
  if(!Number.isNaN(createdMs)) return {source:'created', ms: createdMs, value: created}

  return {source:'none', ms: 0, value: ''}
}
function formatChronologyDateLabel(item){
  const publishedAt = normalizePublishDateValue(item && item.publishedAt)
  if(publishedAt){
    const publishedMs = Date.parse(publishedAt)
    if(!Number.isNaN(publishedMs)){
      const date = new Date(publishedMs)
      return new Intl.DateTimeFormat(undefined, {year:'numeric', month:'short', day:'numeric'}).format(date)
    }
  }

  const source = chronologySourceForItem(item)
  if(!source.value) return ''
  const date = new Date(source.ms || Date.parse(source.value))
  if(Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(undefined, {year:'numeric', month:'short', day:'numeric'}).format(date)
}
function getItemDateLabel(item){
  const publishedAt = normalizePublishDateValue(item && item.publishedAt)
  const formatted = formatChronologyDateLabel(item)
  if(!formatted) return ''
  if(publishedAt){ return `Published: ${formatted}` }

  const source = chronologySourceForItem(item)
  if(source.source === 'titleDate') return `Title: ${formatted}`
  if(source.source === 'created') return `Queued: ${formatted}`
  return formatted
}
function chronoDebugRows(pageId, tabId){
  const pid = normalizePageId(pageId)
  const tid = normalizeTabId(tabId)
  return items
    .filter((item)=>
      !isDividerItem(item) &&
      normalizePageId(item.pageId)===pid &&
      normalizeTabId(item.tabId)===tid
    )
    .map((item)=>{
      const source = chronologySourceForItem(item)
      return {
        id: item.id,
        source: source.source,
        checkedDate: source.value,
        resolvedMs: source.ms,
        publishedAt: item.publishedAt || '',
        created: item.created || '',
        title: (item.title || '').slice(0, 120),
        url: item.url || ''
      }
    })
    .sort((a, b)=>b.resolvedMs - a.resolvedMs)
}
function dumpChronologyDebug(pageId = currentPageId, tabId = getActiveTabId(pageId)){
  const pid = normalizePageId(pageId)
  const tid = normalizeTabId(tabId)
  const rows = chronoDebugRows(pid, tid)
  const missing = rows.filter((row)=>row.source==='created' || row.source==='none').length
  console.groupCollapsed(`[chrono-dump] page=${pid} tab=${tid} rows=${rows.length} fallbackRows=${missing}`)
  console.table(rows)
  console.groupEnd()
  return rows
}
function chronoDumpPayload(pageId = currentPageId, tabId = getActiveTabId(pageId)){
  const pid = normalizePageId(pageId)
  const tid = normalizeTabId(tabId)
  const rows = chronoDebugRows(pid, tid)
  const fallbackRows = rows.filter((row)=>row.source==='created' || row.source==='none').length
  return {
    pageId: pid,
    tabId: tid,
    totalRows: rows.length,
    fallbackRows,
    generatedAt: new Date().toISOString(),
    rows
  }
}
function chronoDumpJson(pageId = currentPageId, tabId = getActiveTabId(pageId)){
  return JSON.stringify(chronoDumpPayload(pageId, tabId), null, 2)
}
async function chronoDumpCopy(pageId = currentPageId, tabId = getActiveTabId(pageId)){
  const json = chronoDumpJson(pageId, tabId)
  try{
    await navigator.clipboard.writeText(json)
    console.log('[chrono-dump] copied full JSON to clipboard')
    return true
  }catch(e){
    if(typeof window.copy === 'function'){
      try{
        window.copy(json)
        console.log('[chrono-dump] copied full JSON to clipboard via DevTools copy()')
        return true
      }catch(copyErr){ }
    }
    console.warn('[chrono-dump] clipboard copy failed, returning JSON string')
    return json
  }
}
function chronoDumpDownload(pageId = currentPageId, tabId = getActiveTabId(pageId)){
  const payload = chronoDumpPayload(pageId, tabId)
  const json = JSON.stringify(payload, null, 2)
  const blob = new Blob([json], {type: 'application/json'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  const safePage = String(payload.pageId || 'page').replace(/[^a-z0-9_-]+/gi, '_')
  const safeTab = String(payload.tabId || 'tab').replace(/[^a-z0-9_-]+/gi, '_')
  a.href = url
  a.download = `chrono-dump-${safePage}-${safeTab}.json`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(()=>URL.revokeObjectURL(url), 1000)
  return payload
}
function chronoDumpOpen(pageId = currentPageId, tabId = getActiveTabId(pageId)){
  const json = chronoDumpJson(pageId, tabId)
  const escaped = json
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
  const win = window.open('', '_blank', 'noopener,noreferrer')
  if(!win){
    console.warn('[chrono-dump] popup blocked; use ytChronoDumpDownload() instead')
    return false
  }
  win.document.open()
  win.document.write(`<pre style="white-space:pre-wrap;word-break:break-word;font:12px/1.4 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;padding:16px;margin:0;">${escaped}</pre>`)
  win.document.close()
  return true
}
function exposeChronologyDebug(){
  const ensureDebugOutput = ()=>{
    let el = document.getElementById('yt-chrono-debug-output')
    if(!el){
      el = document.createElement('textarea')
      el.id = 'yt-chrono-debug-output'
      el.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:2147483647;width:min(92vw,720px);height:220px;padding:10px;border-radius:10px;border:1px solid rgba(255,255,255,0.2);background:rgba(5,10,20,0.95);color:#f5f7ff;font:12px/1.4 ui-monospace,Consolas,monospace;resize:both;box-shadow:0 12px 32px rgba(0,0,0,0.35)' 
      document.body.appendChild(el)
    }
    return el
  }

  const emitChronoText = (text, label)=>{
    const el = ensureDebugOutput()
    el.value = text
    el.title = label
    console.log(label)
    console.log(text)
    return text
  }

  const downloadChronoText = (text, filename)=>{
    const blob = new Blob([text], {type: 'text/plain;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(()=>URL.revokeObjectURL(url), 1000)
    return text
  }

  const openChronoText = (text, filename)=>{
    const blob = new Blob([text], {type: 'text/plain;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const win = window.open(url, '_blank', 'noopener,noreferrer')
    if(!win){
      setTimeout(()=>URL.revokeObjectURL(url), 1000)
      return false
    }
    setTimeout(()=>URL.revokeObjectURL(url), 1000)
    return win
  }

  window.ytChronoDump = (pageId, tabId)=>dumpChronologyDebug(pageId, tabId)
  window.ytChronoDumpJson = (pageId, tabId)=>{
    const text = chronoDumpJson(pageId, tabId)
    const safePage = String(pageId || currentPageId || 'page').replace(/[^a-z0-9_-]+/gi, '_')
    const safeTab = String(tabId || getActiveTabId(pageId || currentPageId) || 'tab').replace(/[^a-z0-9_-]+/gi, '_')
    downloadChronoText(text, `chrono-${safePage}-${safeTab}.json`)
    return emitChronoText(text, 'ytChronoDumpJson')
  }
  window.ytChronoDumpCopy = async (pageId, tabId)=>{
    const text = chronoDumpJson(pageId, tabId)
    try{
      await navigator.clipboard.writeText(text)
      return emitChronoText(text, 'ytChronoDumpCopy')
    }catch(e){
      return emitChronoText(text, 'ytChronoDumpCopy (clipboard unavailable)')
    }
  }
  window.ytChronoDumpDownload = (pageId, tabId)=>chronoDumpDownload(pageId, tabId)
  window.ytChronoDumpOpen = (pageId, tabId)=>chronoDumpOpen(pageId, tabId)
  window.ytChronoEnableDebug = ()=>{
    localStorage.setItem('ytDebugChrono', '1')
    return emitChronoText(JSON.stringify({enabled:true}, null, 2), 'ytChronoEnableDebug')
  }
  window.ytChronoDisableDebug = ()=>{
    localStorage.removeItem('ytDebugChrono')
    return emitChronoText(JSON.stringify({enabled:false}, null, 2), 'ytChronoDisableDebug')
  }
  window.ytChronoCurrentTab = ()=>chronoDumpPayload(currentPageId, getActiveTabId(currentPageId))
  window.ytChronoLogCurrentTab = ()=>{
    const text = logChronoDebugForTab(currentPageId, getActiveTabId(currentPageId), 'console-log')
    const filename = `chrono-${normalizePageId(currentPageId)}-${normalizeTabId(getActiveTabId(currentPageId))}.json`
    downloadChronoText(text || '[]', filename)
    return emitChronoText(text || '[]', 'ytChronoLogCurrentTab')
  }
  window.ytChronoCopyCurrentTab = async ()=>{
    const payload = chronoDumpPayload(currentPageId, getActiveTabId(currentPageId))
    const text = JSON.stringify(payload, null, 2)
    try{
      await navigator.clipboard.writeText(text)
      downloadChronoText(text, `chrono-${normalizePageId(currentPageId)}-${normalizeTabId(getActiveTabId(currentPageId))}.json`)
      return emitChronoText(text, 'ytChronoCopyCurrentTab')
    }catch(e){
      downloadChronoText(text, `chrono-${normalizePageId(currentPageId)}-${normalizeTabId(getActiveTabId(currentPageId))}.json`)
      return emitChronoText(text, 'ytChronoCopyCurrentTab (clipboard unavailable)')
    }
  }
  window.ytChronoDownloadCurrentTab = ()=>{
    const payload = chronoDumpPayload(currentPageId, getActiveTabId(currentPageId))
    const text = JSON.stringify(payload, null, 2)
    const filename = `chrono-${normalizePageId(currentPageId)}-${normalizeTabId(getActiveTabId(currentPageId))}.json`
    return downloadChronoText(text, filename)
  }
  window.ytChronoOpenCurrentTab = ()=>{
    const payload = chronoDumpPayload(currentPageId, getActiveTabId(currentPageId))
    const text = JSON.stringify(payload, null, 2)
    const filename = `chrono-${normalizePageId(currentPageId)}-${normalizeTabId(getActiveTabId(currentPageId))}.txt`
    downloadChronoText(text, filename)
    return openChronoText(text, filename)
  }
  window.ytChronoRefreshCurrentTab = ()=>{
    const pid = normalizePageId(currentPageId)
    const tid = getActiveTabId(pid)
    maybeEnrichChronologicalMetadataForTab(pid, tid)
    const payload = chronoDumpPayload(pid, tid)
    return emitChronoText(JSON.stringify(payload, null, 2), 'ytChronoRefreshCurrentTab')
  }
  window.ytChronoSummary = ()=>{
    const pid = normalizePageId(currentPageId)
    const tid = getActiveTabId(pid)
    const rows = chronoDebugRows(pid, tid)
    const summary = rows.map((row)=>({
      title: row.title,
      source: row.source,
      publishedAt: row.publishedAt || '',
      created: row.created || '',
      checkedDate: row.checkedDate || ''
    }))
    const text = JSON.stringify(summary, null, 2)
    downloadChronoText(text, `chrono-summary-${normalizePageId(currentPageId)}-${normalizeTabId(getActiveTabId(pid))}.json`)
    return emitChronoText(text, 'ytChronoSummary')
  }
}
function loadScrollPositions(){
  try{
    const parsed = JSON.parse(localStorage.getItem(SCROLL_POSITIONS_KEY)||'{}')
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {}
  }catch(e){ return {} }
}
function saveScrollPositions(){ localStorage.setItem(SCROLL_POSITIONS_KEY, JSON.stringify(scrollPositions)) }
function loadLastViewedItems(){
  const raw = localStorage.getItem(LAST_VIEWED_KEY) || ''
  if(!raw) return {}
  try{
    const parsed = JSON.parse(raw)
    if(parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed
  }catch(e){ }
  return {'home::default': raw}
}
function saveLastViewedItems(){ localStorage.setItem(LAST_VIEWED_KEY, JSON.stringify(lastViewedItems)) }
function loadRandomPlaylistSlots(){
  try{
    const parsed = JSON.parse(localStorage.getItem(RANDOM_PLAYLISTS_KEY) || '{}')
    if(!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}

    const result = {}
    Object.keys(parsed).forEach((key)=>{
      const slot = normalizeRandomPlaylistSlot(parsed[key])
      if(slot) result[key] = slot
    })
    return result
  }catch(e){ return {} }
}
function saveRandomPlaylistSlots(){ localStorage.setItem(RANDOM_PLAYLISTS_KEY, JSON.stringify(randomPlaylistSlots)) }
function removeSavedLink(id){
  savedLinks = savedLinks.filter((link)=>link.id!==id)
  savedShelves = savedShelves.map((shelf)=>({
    ...shelf,
    itemIds: Array.isArray(shelf.itemIds) ? shelf.itemIds.filter((itemId)=>itemId!==id) : []
  }))
  saveSavedLinks()
  saveSavedShelves()
  renderSavedLinks()
}
function loadTopbarRows(){
  try{
    const parsed = JSON.parse(localStorage.getItem(TOPBAR_ROWS_KEY)||'[]')
    if(!Array.isArray(parsed)) return []
    return parsed
      .filter(row=>row && row.id)
      .map(row=>({
        id: row.id,
        name: typeof row.name==='string' ? row.name : 'Row',
        symbol: typeof row.symbol==='string' && row.symbol.trim() ? row.symbol.trim().slice(0, 1) : '#',
        links: Array.isArray(row.links)
          ? row.links
              .filter(link=>link && link.id && link.url)
              .map(link=>({
                id: link.id,
                title: typeof link.title==='string' ? link.title : link.url,
                url: typeof link.url==='string' ? link.url : '',
                iconUrl: normalizeIconChoice(link.iconUrl || '')
              }))
          : []
      }))
  }catch(e){ return [] }
}
function loadTopbarLinkCopy(){
  try{
    const copy = JSON.parse(localStorage.getItem(TOPBAR_LINK_COPY_KEY) || 'null')
    if(!copy || typeof copy.url !== 'string' || typeof copy.title !== 'string') return null
    const url = normalizeUrl(copy.url)
    try{ new URL(url) }catch(e){ return null }
    return {
      title: copy.title,
      url,
      iconUrl: normalizeIconChoice(copy.iconUrl || '')
    }
  }catch(error){
    console.error('Failed to load copied favorite link info', error)
    return null
  }
}
function saveTopbarRows(){ localStorage.setItem(TOPBAR_ROWS_KEY, JSON.stringify(topbarRows)) }
function saveTopbarLinkCopy(){ localStorage.setItem(TOPBAR_LINK_COPY_KEY, JSON.stringify(topbarLinkCopy)) }
function loadTopbarActiveRowId(){ return localStorage.getItem(TOPBAR_ACTIVE_ROW_KEY) || '' }
function saveTopbarActiveRowId(){ localStorage.setItem(TOPBAR_ACTIVE_ROW_KEY, activeTopbarRowId || '') }
function normalizeUrl(value){
  const raw = (value || '').trim()
  if(!raw) return ''
  if(/^https?:\/\//i.test(raw)) return raw
  return `https://${raw}`
}

function normalizePlaylistUrl(value){
  const raw = normalizeUrl(value)
  if(!raw) return ''

  try{
    const parsed = new URL(raw)
    const host = parsed.hostname.replace(/^www\./, '')
    if(!(host === 'youtube.com' || host.endsWith('.youtube.com'))) return ''

    const listId = (parsed.searchParams.get('list') || '').trim()
    if(!listId) return ''
    return `https://www.youtube.com/playlist?list=${encodeURIComponent(listId)}`
  }catch(e){ return '' }
}

function normalizeIconUrl(value){
  const url = normalizeUrl(value)
  if(!url) return ''
  try{
    const parsed = new URL(url)
    if(!(parsed.protocol === 'http:' || parsed.protocol === 'https:')) return ''
    return parsed.toString()
  }catch(e){ return '' }
}

function looksLikeImageUrl(url){
  try{
    const parsed = new URL(url)
    return /\.(ico|png|svg|jpe?g|webp|gif)$/i.test(parsed.pathname || '')
  }catch(e){ return false }
}

function colorFaviconFromHost(host){
  const cleanHost = (host || '').trim().replace(/^www\./i, '')
  if(!cleanHost) return ''
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(cleanHost)}&sz=64`
}

function normalizeIconChoice(value){
  const direct = normalizeIconUrl(value)
  if(!direct) return ''
  try{
    const parsed = new URL(direct)
    if(looksLikeImageUrl(direct)) return direct
    return colorFaviconFromHost(parsed.hostname) || direct
  }catch(e){ return direct }
}

function normalizeRandomPlaylistSlot(slot){
  if(!slot || typeof slot !== 'object' || Array.isArray(slot)) return null
  const playlistUrl = normalizePlaylistUrl(slot.playlistUrl || '')
  if(!playlistUrl) return null

  const title = (typeof slot.title === 'string' ? slot.title : '').trim() || 'Playlist Sequence'
  const shuffledItems = Array.isArray(slot.shuffledItems)
    ? slot.shuffledItems
        .filter((item)=>item && typeof item.url === 'string')
        .map((item)=>(
          {
            url: item.url,
            title: (typeof item.title === 'string' ? item.title : '').trim() || item.url
          }
        ))
    : []

  const parsedIndex = Number(slot.currentIndex)
  const currentIndex = Number.isInteger(parsedIndex) && parsedIndex >= -1 ? parsedIndex : 0

  return {
    title,
    playlistUrl,
    shuffledItems,
    currentIndex: Math.min(currentIndex, shuffledItems.length),
    needsShuffle: !!slot.needsShuffle || !shuffledItems.length
  }
}

function normalizeHeaderLink(link){
  if(!link || !link.id) return null

  const url = normalizeUrl(typeof link.url === 'string' ? link.url : '')
  if(!url) return null

  const title = typeof link.title === 'string' && link.title.trim() ? link.title.trim() : url

  return {
    id: link.id,
    title,
    url,
    created: link.created || new Date().toISOString(),
    isRandom: false,
    shuffledItems: [],
    currentIndex: 0,
    needsShuffle: true
  }
}

function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,8) }
function getRandomPlaylistKey(pageId, tabId){ return getScrollKey(pageId, tabId) }
function getRandomPlaylistSlot(pageId, tabId){
  return randomPlaylistSlots[getRandomPlaylistKey(pageId, tabId)] || null
}
function setRandomPlaylistSlot(pageId, tabId, slot){
  const key = getRandomPlaylistKey(pageId, tabId)
  const normalized = normalizeRandomPlaylistSlot(slot)
  if(normalized) randomPlaylistSlots[key] = normalized
  else delete randomPlaylistSlots[key]
  saveRandomPlaylistSlots()
  render()
}
function removeRandomPlaylistSlot(pageId, tabId){
  const key = getRandomPlaylistKey(pageId, tabId)
  if(!randomPlaylistSlots[key]) return false
  delete randomPlaylistSlots[key]
  saveRandomPlaylistSlots()
  render()
  return true
}
function deleteRandomPlaylistSlotsForPage(pageId){
  const prefix = `${normalizePageId(pageId)}::`
  let changed = false
  Object.keys(randomPlaylistSlots).forEach((key)=>{
    if(!key.startsWith(prefix)) return
    delete randomPlaylistSlots[key]
    changed = true
  })
  if(changed) saveRandomPlaylistSlots()
}
function preparePlaylistSequence(list){
  return Array.isArray(list) ? list.slice() : []
}
function prepareRandomPlaylistSequence(list){
  if(!Array.isArray(list)) return []
  const shuffled = list.slice()
  for(let index = shuffled.length - 1; index > 0; index -= 1){
    const swapIndex = Math.floor(Math.random() * (index + 1))
    const current = shuffled[index]
    shuffled[index] = shuffled[swapIndex]
    shuffled[swapIndex] = current
  }
  return shuffled
}
function initialPlaylistSequenceIndex(list){
  return Array.isArray(list) && list.length ? (list.length - 1) : -1
}
function applyPlaylistRange(items, start, end){
  const safeStart = Number.isInteger(start) && start > 0 ? start : 1
  const safeEnd = Number.isInteger(end) && end > 0 ? end : 0
  const fromIndex = Math.max(0, safeStart - 1)
  const toIndex = safeEnd > 0 ? safeEnd : items.length
  return items.slice(fromIndex, Math.max(fromIndex, toIndex))
}
function playlistSlotStatus(slot){
  if(!slot || slot.needsShuffle || !slot.shuffledItems.length) return 'Ready to load'
  if(slot.currentIndex < 0) return 'Sequence complete'
  return `Next: ${slot.currentIndex + 1}`
}
function linkShuffleStatus(link){
  if(!link || !link.isRandom) return ''
  if(link.needsShuffle || !link.shuffledItems.length) return 'playlist ready'
  if(link.currentIndex < 0) return 'playlist complete'
  return `next ${link.currentIndex + 1}`
}
function normalizePlaylistVideos(items){
  const seen = new Set()
  return (Array.isArray(items) ? items : [])
    .filter((item)=>item && typeof item.url === 'string')
    .map((item)=>(
      {
        url: item.url,
        title: (typeof item.title === 'string' ? item.title : '').trim() || item.url
      }
    ))
    .filter((item)=>{
      if(!item.url || seen.has(item.url)) return false
      seen.add(item.url)
      return true
    })
}
function requestExtensionAction(action, payload){
  return new Promise((resolve, reject)=>{
    const requestId = `bridge-${uid()}`
    const targetOrigin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : '*'
    let settled = false

    const cleanup = ()=>{
      settled = true
      clearTimeout(timeoutHandle)
      window.removeEventListener('message', handleMessage)
    }

    const handleMessage = (event)=>{
      if(event.source !== window) return
      const data = event.data
      if(!data || data.source !== 'ytqueue-extension' || data.requestId !== requestId) return
      cleanup()
      if(data.ok) resolve(data.payload)
      else reject(new Error(data.error || 'Extension request failed'))
    }

    const timeoutHandle = setTimeout(()=>{
      if(settled) return
      cleanup()
      reject(new Error('Extension bridge timed out'))
    }, 8000)

    window.addEventListener('message', handleMessage)
    window.postMessage({source:'ytqueue-app', requestId, action, payload: payload || {}}, targetOrigin)
  })
}
function requestMusicItemDurations(musicItems){
  const missingItems = musicItems.filter((item)=>{
    if(!item || !item.id || !item.url || Number(item.durationSeconds) > 0 || musicDurationLookups.has(item.id)) return false
    musicDurationLookups.add(item.id)
    musicDurationPending.add(item.id)
    return true
  })
  for(let offset = 0; offset < missingItems.length; offset += 25){
    const batch = missingItems.slice(offset, offset + 25)
    requestExtensionAction('fetch-video-durations', {
      items:batch.map((item)=>({id:item.id, url:item.url, videoId:item.videoId || extractVideoId(item.url)}))
    }).then((payload)=>{
      batch.forEach((item)=>musicDurationPending.delete(item.id))
      const durations = Array.isArray(payload && payload.durations) ? payload.durations : []
      durations.forEach((result)=>{
        const item = items.find((entry)=>entry.id===result.id)
        const seconds = Number(result.durationSeconds)
        if(item && Number.isFinite(seconds) && seconds > 0) item.durationSeconds = Math.round(seconds)
      })
      if(durations.some((result)=>Number(result.durationSeconds) > 0)) save()
      if(currentPageId === MUSIC_PAGE_ID) renderPreservingSectionScroll()
    }).catch((error)=>{
      batch.forEach((item)=>musicDurationPending.delete(item.id))
      console.error('Could not load music video durations:', error)
      if(currentPageId === MUSIC_PAGE_ID) renderPreservingSectionScroll()
    })
  }
}
async function fetchPlaylistVideos(playlistUrl){
  const normalizedUrl = normalizePlaylistUrl(playlistUrl)
  if(!normalizedUrl) throw new Error('Please enter a valid YouTube playlist URL')
  const payload = await requestExtensionAction('fetch-playlist-items', {playlistUrl: normalizedUrl})
  return normalizePlaylistVideos(payload && payload.items)
}
async function openExternalUrl(url){
  const normalizedUrl = normalizeUrl(url)
  if(!normalizedUrl) throw new Error('Missing URL')
  await requestExtensionAction('open-url', {url: normalizedUrl})
}
function setHeaderLinkRandomMode(id, enabled){
  const link = headerLinks.find((item)=>item.id===id)
  if(!link) return false

  if(enabled){
    const playlistUrl = normalizePlaylistUrl(link.url)
    if(!playlistUrl){
      alert('Playlist mode requires a valid YouTube playlist URL.')
      return false
    }
    link.url = playlistUrl
    link.isRandom = true
    if(!Array.isArray(link.shuffledItems)) link.shuffledItems = []
    if(!Number.isInteger(link.currentIndex) || link.currentIndex < 0) link.currentIndex = 0
    if(typeof link.needsShuffle !== 'boolean') link.needsShuffle = !link.shuffledItems.length
  }else{
    link.isRandom = false
  }

  saveHeaderLinks()
  renderLeftNav()
  return true
}
function setPageRandomMode(pageId, enabled){
  const pid = normalizePageId(pageId)
  const page = pages.find((item)=>item.id===pid)
  if(!page) return false

  if(enabled){
    const urlInput = prompt('Paste YouTube playlist URL', page.randomPlaylistUrl || '')
    if(urlInput === null) return false
    const playlistUrl = normalizePlaylistUrl(urlInput)
    if(!playlistUrl){
      alert('Playlist mode requires a valid YouTube playlist URL.')
      return false
    }
    const samePlaylist = page.randomPlaylistUrl === playlistUrl
    page.isRandom = true
    page.randomPlaylistUrl = playlistUrl
    page.randomShuffledItems = samePlaylist ? (Array.isArray(page.randomShuffledItems) ? page.randomShuffledItems : []) : []
    page.randomCurrentIndex = samePlaylist ? Number(page.randomCurrentIndex) || 0 : 0
    page.randomNeedsShuffle = samePlaylist ? !!page.randomNeedsShuffle : true
    page.randomRangeStart = Number.isInteger(page.randomRangeStart) && page.randomRangeStart > 0 ? page.randomRangeStart : 1
    page.randomRangeEnd = Number.isInteger(page.randomRangeEnd) && page.randomRangeEnd > 0 ? page.randomRangeEnd : 0
    page.randomReverse = !!page.randomReverse
    page.randomOrder = !!page.randomOrder
  }else{
    page.isRandom = false
    page.randomPlaylistUrl = ''
    page.randomShuffledItems = []
    page.randomCurrentIndex = 0
    page.randomNeedsShuffle = true
    page.randomRangeStart = 1
    page.randomRangeEnd = 0
    page.randomReverse = false
    page.randomOrder = false
  }

  savePages()
  renderLeftNav()
  return true
}
async function triggerRandomPage(pageId){
  const pid = normalizePageId(pageId)
  const page = pages.find((item)=>item.id===pid)
  if(!page || !page.isRandom || !page.randomPlaylistUrl) return

  if(page.randomNeedsShuffle || !Array.isArray(page.randomShuffledItems) || !page.randomShuffledItems.length){
    try{
      const videos = await fetchPlaylistVideos(page.randomPlaylistUrl)
      const rangedVideos = applyPlaylistRange(videos, page.randomRangeStart, page.randomRangeEnd)
      if(!rangedVideos.length){
        alert('No videos were found in that playlist.')
        return
      }
      const prepared = page.randomOrder
        ? prepareRandomPlaylistSequence(rangedVideos)
        : preparePlaylistSequence(rangedVideos)
      page.randomShuffledItems = page.randomReverse ? prepared.reverse() : prepared
      page.randomCurrentIndex = initialPlaylistSequenceIndex(page.randomShuffledItems)
      page.randomNeedsShuffle = false
      savePages()
      renderLeftNav()
    }catch(e){
      alert(e && e.message ? e.message : 'Could not load that playlist from the extension.')
      return
    }
  }

  if(page.randomCurrentIndex < 0){
    page.randomCurrentIndex = initialPlaylistSequenceIndex(page.randomShuffledItems)
    page.randomNeedsShuffle = false
    savePages()
    renderLeftNav()
  }

  const nextVideo = page.randomShuffledItems[page.randomCurrentIndex]
  if(!nextVideo || !nextVideo.url){
    alert('The next playlist video could not be opened.')
    return
  }

  page.randomCurrentIndex -= 1
  savePages()
  renderLeftNav()

  try{
    await openExternalUrl(nextVideo.url)
  }catch(e){
    window.open(nextVideo.url, '_blank', 'noopener,noreferrer')
  }
}
function updateRandomPageSettings(pageId, nextUrlInput, nextRangeStartInput, nextRangeEndInput, reverseOrder, randomOrder){
  const pid = normalizePageId(pageId)
  const page = pages.find((item)=>item.id===pid)
  if(!page || !page.isRandom) return false

  const playlistUrl = normalizePlaylistUrl(nextUrlInput)
  if(!playlistUrl){
    alert('Please enter a valid YouTube playlist URL.')
    return false
  }

  const parsedStart = Number((nextRangeStartInput || '').trim())
  const parsedEnd = Number((nextRangeEndInput || '').trim())
  const rangeStart = Number.isInteger(parsedStart) && parsedStart > 0 ? parsedStart : 1
  const rangeEnd = Number.isInteger(parsedEnd) && parsedEnd > 0 ? parsedEnd : 0

  if(rangeEnd > 0 && rangeEnd < rangeStart){
    alert('The end of the range must be greater than or equal to the start.')
    return false
  }

  const playlistChanged = page.randomPlaylistUrl !== playlistUrl
  const rangeChanged = (page.randomRangeStart || 1) !== rangeStart || (page.randomRangeEnd || 0) !== rangeEnd
  const reverseChanged = !!page.randomReverse !== !!reverseOrder
  const randomOrderChanged = !!page.randomOrder !== !!randomOrder

  page.randomPlaylistUrl = playlistUrl
  page.randomRangeStart = rangeStart
  page.randomRangeEnd = rangeEnd
  page.randomReverse = !!reverseOrder
  page.randomOrder = !!randomOrder

  if(playlistChanged || rangeChanged || reverseChanged || randomOrderChanged){
    page.randomShuffledItems = []
    page.randomCurrentIndex = -1
    page.randomNeedsShuffle = true
  }

  savePages()
  renderLeftNav()
  return true
}
async function triggerHeaderRandomLink(linkId){
  const link = headerLinks.find((item)=>item.id===linkId)
  if(!link || !link.isRandom) return

  if(link.needsShuffle || !link.shuffledItems.length){
    try{
      const videos = await fetchPlaylistVideos(link.url)
      if(!videos.length){
        alert('No videos were found in that playlist.')
        return
      }
      link.shuffledItems = preparePlaylistSequence(videos)
      link.currentIndex = initialPlaylistSequenceIndex(link.shuffledItems)
      link.needsShuffle = false
      saveHeaderLinks()
      renderLeftNav()
    }catch(e){
      alert(e && e.message ? e.message : 'Could not load that playlist from the extension.')
      return
    }
  }

  if(link.currentIndex < 0){
    link.currentIndex = initialPlaylistSequenceIndex(link.shuffledItems)
    link.needsShuffle = false
    saveHeaderLinks()
    renderLeftNav()
  }

  const nextVideo = link.shuffledItems[link.currentIndex]
  if(!nextVideo || !nextVideo.url){
    alert('The next playlist video could not be opened.')
    return
  }

  link.currentIndex -= 1
  saveHeaderLinks()
  renderLeftNav()

  try{
    await openExternalUrl(nextVideo.url)
  }catch(e){
    window.open(nextVideo.url, '_blank', 'noopener,noreferrer')
  }
}
function promptForRandomPlaylistSlot(existingSlot){
  const urlInput = prompt('Paste YouTube playlist URL', existingSlot ? existingSlot.playlistUrl : '')
  if(urlInput === null) return null

  const playlistUrl = normalizePlaylistUrl(urlInput)
  if(!playlistUrl){
    alert('Please enter a valid YouTube playlist URL.')
    return null
  }

  const titleInput = prompt('Button label', existingSlot ? existingSlot.title : 'Playlist Sequence')
  if(titleInput === null) return null

  const title = titleInput.trim() || (existingSlot ? existingSlot.title : '') || 'Playlist Sequence'
  const samePlaylist = !!existingSlot && existingSlot.playlistUrl === playlistUrl

  return {
    title,
    playlistUrl,
    shuffledItems: samePlaylist ? existingSlot.shuffledItems : [],
    currentIndex: samePlaylist ? existingSlot.currentIndex : 0,
    needsShuffle: samePlaylist ? !!existingSlot.needsShuffle : true
  }
}
function configureRandomPlaylistSlot(pageId){
  const pid = normalizePageId(pageId)
  const tid = getActiveTabId(pid)
  const existingSlot = getRandomPlaylistSlot(pid, tid)

  if(existingSlot){
    const action = prompt('Playlist sequence button already exists here. Type: edit or remove', 'edit')
    if(!action) return
    const next = action.trim().toLowerCase()
    if(next === 'remove' || next === 'delete'){
      if(confirm('Remove the playlist sequence button from this tab?')) removeRandomPlaylistSlot(pid, tid)
      return
    }
    if(next !== 'edit') return
  }

  const slot = promptForRandomPlaylistSlot(existingSlot)
  if(!slot) return
  setRandomPlaylistSlot(pid, tid, slot)
}
async function triggerRandomPlaylistSlot(pageId, tabId){
  const pid = normalizePageId(pageId)
  const tid = normalizeTabId(tabId)
  let slot = getRandomPlaylistSlot(pid, tid)
  if(!slot) return

  if(slot.needsShuffle || !slot.shuffledItems.length){
    try{
      const videos = await fetchPlaylistVideos(slot.playlistUrl)
      if(!videos.length){
        alert('No videos were found in that playlist.')
        return
      }
      slot = {
        ...slot,
        shuffledItems: preparePlaylistSequence(videos),
        currentIndex: initialPlaylistSequenceIndex(videos),
        needsShuffle: false
      }
      setRandomPlaylistSlot(pid, tid, slot)
    }catch(e){
      alert(e && e.message ? e.message : 'Could not load that playlist from the extension.')
      return
    }
  }

  slot = getRandomPlaylistSlot(pid, tid)
  if(!slot) return

  if(slot.currentIndex < 0){
    slot = {
      ...slot,
      currentIndex: initialPlaylistSequenceIndex(slot.shuffledItems),
      needsShuffle: false
    }
    setRandomPlaylistSlot(pid, tid, slot)
  }

  const nextVideo = slot.shuffledItems[slot.currentIndex]
  if(!nextVideo || !nextVideo.url){
    alert('The next playlist video could not be opened.')
    return
  }

  setRandomPlaylistSlot(pid, tid, {...slot, currentIndex: slot.currentIndex - 1})
  try{
    await openExternalUrl(nextVideo.url)
  }catch(e){
    window.open(nextVideo.url, '_blank', 'noopener,noreferrer')
  }
}
function renderRandomPlaylistButton(pageId, tabId){
  const slot = getRandomPlaylistSlot(pageId, tabId)
  if(!slot) return

  const wrap = document.createElement('div')
  wrap.className = 'random-playlist-wrap'

  const button = document.createElement('button')
  button.type = 'button'
  button.className = 'random-playlist-btn'
  button.textContent = slot.title
  button.title = slot.playlistUrl
  button.addEventListener('click', ()=>{ triggerRandomPlaylistSlot(pageId, tabId) })

  const status = document.createElement('div')
  status.className = 'random-playlist-status'
  status.textContent = playlistSlotStatus(slot)

  wrap.appendChild(button)
  wrap.appendChild(status)
  sections.appendChild(wrap)
}
function ensureTopbarState(){
  if(!Array.isArray(topbarRows)) topbarRows = []
  if(!topbarRows.length){
    topbarRows = [
      {id: uid(), name: 'Main', symbol: '#', links: []},
      {id: uid(), name: 'Small row', symbol: '#', links: []},
      {id: uid(), name: 'Small row 2', symbol: '#', links: []}
    ]
    saveTopbarRows()
  }
  if(topbarRows.length===1){
    topbarRows.push({id: uid(), name: 'Small row', symbol: '#', links: []})
    saveTopbarRows()
  }
  if(topbarRows.length===2){
    topbarRows.push({id: uid(), name: 'Small row 2', symbol: '#', links: []})
    saveTopbarRows()
  }
  if(topbarRows.length>3){
    topbarRows[2].links = topbarRows[2].links.concat(topbarRows.slice(3).flatMap(row=>row.links))
    topbarRows = topbarRows.slice(0, 3)
    saveTopbarRows()
  }
  if(!topbarRows.some(row=>row.id===activeTopbarRowId)){
    activeTopbarRowId = topbarRows[0].id
    saveTopbarActiveRowId()
  }
}
function getActiveTopbarRow(){
  ensureTopbarState()
  return topbarRows.find(row=>row.id===activeTopbarRowId) || topbarRows[0]
}
function makeFaviconCandidates(url, iconUrl = ''){
  const candidates = []
  const custom = normalizeIconChoice(iconUrl)
  if(custom) candidates.push(custom)
  try{
    const parsed = new URL(url)
    const host = parsed.hostname
    const origin = parsed.origin
    candidates.push(
      colorFaviconFromHost(host),
      `https://api.faviconkit.com/${encodeURIComponent(host)}/64`,
      `${origin}/favicon.ico`,
      `${origin}/favicon.png`,
      `${origin}/apple-touch-icon.png`,
      `${origin}/favicon-32x32.png`,
      `https://icons.duckduckgo.com/ip3/${encodeURIComponent(host)}.ico`
    )
  }catch(e){
    return candidates
  }
  return Array.from(new Set(candidates))
}
function fallbackGlyph(title, url){
  const source = (title || '').trim() || (url || '').trim()
  if(!source) return '?'
  const first = source.replace(/^https?:\/\//i, '').trim().charAt(0).toUpperCase()
  return first || '?'
}
function bindTopbarHoldHandlers(){
  if(!topbarLinksEl) return
  const showManage = (linkId, rowId)=>{
    const row = topbarRows.find((item)=>item.id===rowId)
    if(!row || !row.links.some((link)=>link.id===linkId)) return
    activeTopbarRowId = row.id
    topbarSelectedLinkId = linkId
    topbarManageOpen = true
    saveTopbarActiveRowId()
    renderHeaderLinks()
  }
  const beginHold = (event)=>{
    if(event.type==='mousedown' && event.button!==0) return
    const button = event.target.closest && event.target.closest('.topbar-link-icon:not(.add)')
    if(!button) return
    const touch = event.type==='touchstart' ? event.changedTouches[0] : null
    clearTimeout(topbarHoldState.timer)
    topbarHoldState.linkId = button.dataset.linkId
    topbarHoldState.rowId = button.dataset.rowId
    topbarHoldState.startX = touch ? touch.clientX : event.clientX
    topbarHoldState.startY = touch ? touch.clientY : event.clientY
    topbarHoldState.timer = setTimeout(()=>{
      topbarHoldState.timer = null
      topbarHoldState.suppressClickLinkId = topbarHoldState.linkId
      topbarHoldState.suppressClickUntil = Date.now() + 1000
      showManage(topbarHoldState.linkId, topbarHoldState.rowId)
    }, 600)
  }
  const cancelHold = ()=>{
    clearTimeout(topbarHoldState.timer)
    topbarHoldState.timer = null
    topbarHoldState.linkId = ''
    topbarHoldState.rowId = ''
  }
  topbarLinksEl.addEventListener('mousedown', beginHold)
  topbarLinksEl.addEventListener('touchstart', beginHold, {passive:true})
  document.addEventListener('mouseup', cancelHold)
  document.addEventListener('touchend', cancelHold)
  document.addEventListener('touchcancel', cancelHold)
  document.addEventListener('touchmove', (event)=>{
    if(!topbarHoldState.timer || !event.touches.length) return
    const touch = event.touches[0]
    if(Math.hypot(touch.clientX-topbarHoldState.startX, touch.clientY-topbarHoldState.startY)>10){
      cancelHold()
    }
  }, {passive:true})
  document.addEventListener('mousemove', (event)=>{
    if(!topbarHoldState.timer) return
    if(Math.hypot(event.clientX-topbarHoldState.startX, event.clientY-topbarHoldState.startY)>10){
      cancelHold()
    }
  })
  topbarLinksEl.addEventListener('contextmenu', (event)=>{
    const button = event.target.closest && event.target.closest('.topbar-link-icon:not(.add)')
    if(!button) return
    event.preventDefault()
    showManage(button.dataset.linkId, button.dataset.rowId)
  })
}
bindTopbarHoldHandlers()
function addTopbarLink(){
  const row = getActiveTopbarRow()
  if(!row) return
  if(topbarLinkCopy && confirm(`Copy URL and icon from "${topbarLinkCopy.title}"?`)){
    const titleInput = prompt('Label for copied link', `${topbarLinkCopy.title} copy`)
    if(titleInput===null) return
    row.links.push({
      id: uid(),
      title: titleInput.trim() || `${topbarLinkCopy.title} copy`,
      url: topbarLinkCopy.url,
      iconUrl: topbarLinkCopy.iconUrl
    })
    saveTopbarRows()
    renderHeaderLinks()
    return
  }
  const urlInput = prompt('Website URL')
  if(!urlInput) return
  const url = normalizeUrl(urlInput)
  try{ new URL(url) }catch(e){ alert('Please enter a valid URL'); return }
  let defaultTitle = url
  try{ defaultTitle = new URL(url).hostname.replace(/^www\./i, '') }catch(e){}
  const titleInput = prompt('Label (optional)', defaultTitle)
  const iconInput = prompt('Icon URL or website (optional)\nPaste image URL OR domain like netflix.com for colored favicon', '')
  const iconUrl = normalizeIconChoice(iconInput || '')
  const link = {id: uid(), title: (titleInput || '').trim() || defaultTitle, url, iconUrl}
  row.links.push(link)
  saveTopbarRows()
  renderHeaderLinks()
}
function editTopbarLink(linkId){
  const row = getActiveTopbarRow()
  if(!row) return
  const link = row.links.find(item=>item.id===linkId)
  if(!link) return
  const urlInput = prompt('Edit URL', link.url)
  if(!urlInput) return
  const url = normalizeUrl(urlInput)
  try{ new URL(url) }catch(e){ alert('Please enter a valid URL'); return }
  const titleInput = prompt('Edit label', link.title)
  if(titleInput===null) return
  link.url = url
  link.title = titleInput.trim() || link.title
  saveTopbarRows()
  renderHeaderLinks()
}
function setTopbarLinkIcon(linkId){
  const row = getActiveTopbarRow()
  if(!row) return
  const link = row.links.find(item=>item.id===linkId)
  if(!link) return
  const iconInput = prompt(
    'Set custom icon URL\nLeave empty to clear custom icon.',
    link.iconUrl || ''
  )
  if(iconInput===null) return
  const trimmed = iconInput.trim()
  if(!trimmed){
    link.iconUrl = ''
    saveTopbarRows()
    renderHeaderLinks()
    return
  }
  const iconUrl = normalizeIconChoice(trimmed)
  if(!iconUrl){
    alert('Please enter a valid image URL or website/domain.')
    return
  }
  link.iconUrl = iconUrl
  saveTopbarRows()
  renderHeaderLinks()
}
function deleteTopbarLink(linkId){
  const row = getActiveTopbarRow()
  if(!row) return
  const link = row.links.find(item=>item.id===linkId)
  if(!link) return
  if(!confirm(`Delete link "${link.title}"?`)) return
  row.links = row.links.filter(item=>item.id!==linkId)
  if(topbarSelectedLinkId===linkId) topbarSelectedLinkId = null
  saveTopbarRows()
  renderHeaderLinks()
}
function moveTopbarLink(linkId, delta){
  const row = topbarRows.find(item=>item.links.some(link=>link.id===linkId))
  if(!row) return
  const index = row.links.findIndex(item=>item.id===linkId)
  const nextIndex = index + delta
  if(index<0 || nextIndex<0 || nextIndex>=row.links.length) return
  const [link] = row.links.splice(index, 1)
  row.links.splice(nextIndex, 0, link)
  saveTopbarRows()
  renderHeaderLinks()
}
function moveTopbarLinkToOtherLowerRow(linkId){
  const sourceIndex = topbarRows.findIndex(row=>row.links.some(link=>link.id===linkId))
  if(sourceIndex!==1 && sourceIndex!==2) return
  const targetIndex = sourceIndex===1 ? 2 : 1
  const sourceRow = topbarRows[sourceIndex]
  const targetRow = topbarRows[targetIndex]
  const linkIndex = sourceRow.links.findIndex(link=>link.id===linkId)
  if(linkIndex<0 || !targetRow) return
  const [link] = sourceRow.links.splice(linkIndex, 1)
  targetRow.links.push(link)
  activeTopbarRowId = targetRow.id
  saveTopbarRows()
  saveTopbarActiveRowId()
  renderHeaderLinks()
}
function advanceTopbarSecondaryRow(){
  secondaryTopbarRowIndex = secondaryTopbarRowIndex===1 ? 2 : 1
  renderHeaderLinks()
}
function renameTopbarLink(linkId){
  const row = getActiveTopbarRow()
  const link = row && row.links.find(item=>item.id===linkId)
  if(!link) return
  const titleInput = prompt('Rename link', link.title)
  if(titleInput===null) return
  link.title = titleInput.trim() || link.title
  saveTopbarRows()
  renderHeaderLinks()
}
function clearRangeFlags(){
  rangeFlagStartId = null
  rangeFlagEndId = null
}
function applyRangeSelectionFromList(list){
  if(!rangeFlagStartId || !rangeFlagEndId || !Array.isArray(list)) return
  const startIndex = list.findIndex(item=>item.id===rangeFlagStartId)
  const endIndex = list.findIndex(item=>item.id===rangeFlagEndId)
  if(startIndex<0 || endIndex<0) return
  const from = Math.min(startIndex, endIndex)
  const to = Math.max(startIndex, endIndex)
  for(let index = from; index <= to; index += 1){
    selectedItemIds.add(list[index].id)
  }
}
function escapeRegExp(value){ return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') }
function normalizePhrase(value){ return (value || '').trim().replace(/\s+/g, ' ') }
function getPageTitleFilters(pageId){
  const pid = normalizePageId(pageId)
  if(!Array.isArray(pageTitleFilters[pid])) pageTitleFilters[pid] = []
  return pageTitleFilters[pid]
}
function addPageTitleFilter(pageId, phrase){
  const pid = normalizePageId(pageId)
  const next = normalizePhrase(phrase)
  if(!next) return false
  const list = getPageTitleFilters(pid)
  if(list.some(item=>item.toLowerCase()===next.toLowerCase())) return false
  list.push(next)
  savePageTitleFilters()
  return true
}
function editPageTitleFilter(pageId, index, phrase){
  const pid = normalizePageId(pageId)
  const list = getPageTitleFilters(pid)
  if(index<0 || index>=list.length) return false
  const next = normalizePhrase(phrase)
  if(!next) return false
  if(list.some((item, itemIndex)=>itemIndex!==index && item.toLowerCase()===next.toLowerCase())) return false
  list[index] = next
  savePageTitleFilters()
  return true
}
function removePageTitleFilter(pageId, index){
  const pid = normalizePageId(pageId)
  const list = getPageTitleFilters(pid)
  if(index<0 || index>=list.length) return false
  list.splice(index, 1)
  savePageTitleFilters()
  return true
}
function applyPageTitleFilters(title, pageId){
  const source = title || ''
  if(!source) return source
  const filters = getPageTitleFilters(pageId)
  if(!filters.length) return source

  let cleaned = source
  const ordered = filters.slice().sort((a, b)=>b.length - a.length)
  ordered.forEach(phrase=>{
    const spacedPhrase = escapeRegExp(phrase).replace(/\s+/g, '\\s+')
    cleaned = cleaned.replace(new RegExp(spacedPhrase, 'ig'), ' ')
  })

  cleaned = cleaned
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([|:\-])\s+/g, ' $1 ')
    .replace(/^[\s|:\-]+|[\s|:\-]+$/g, '')
    .trim()

  return cleaned || source
}

function attachLongPress(target, onLongPress, delayMs = 600){
  let timer = null
  let didLongPress = false

  const start = (ev)=>{
    if(ev.type==='mousedown' && ev.button!==0) return
    didLongPress = false
    clearTimeout(timer)
    timer = setTimeout(()=>{
      didLongPress = true
      onLongPress()
    }, delayMs)
  }
  const cancel = ()=>{ clearTimeout(timer) }

  target.addEventListener('mousedown', start)
  target.addEventListener('mouseup', cancel)
  target.addEventListener('mouseleave', cancel)
  target.addEventListener('touchstart', start, {passive:true})
  target.addEventListener('touchend', cancel)
  target.addEventListener('touchcancel', cancel)

  return {
    consume(){
      if(!didLongPress) return false
      didLongPress = false
      return true
    }
  }
}
function closeHoldDialog(){
  holdDialogState = null
  if(!holdDialogEl) return
  holdDialogEl.classList.add('hidden')
  holdDialogEl.setAttribute('aria-hidden', 'true')
}
function closeTitleFilterOverlay(){
  if(titleFilterOverlayPageId===null) return
  titleFilterOverlayPageId = null
  render()
}
function movePage(pageId, delta){
  const pid = normalizePageId(pageId)
  const index = pages.findIndex(page=>page.id===pid)
  if(index<0) return false
  const nextIndex = index + delta
  if(nextIndex<0 || nextIndex>=pages.length) return false
  const copy = pages.slice()
  const [page] = copy.splice(index, 1)
  copy.splice(nextIndex, 0, page)
  pages = copy
  savePages()
  renderLeftNav()
  render()
  return true
}
function moveTabInPage(pageId, tabId, delta){
  const pid = normalizePageId(pageId)
  const tid = normalizeTabId(tabId)
  const tabs = getPageTabs(pid).slice()
  const index = tabs.findIndex(tab=>tab.id===tid)
  if(index<0) return false
  const nextIndex = index + delta
  if(nextIndex<0 || nextIndex>=tabs.length) return false
  const [tab] = tabs.splice(index, 1)
  tabs.splice(nextIndex, 0, tab)
  pageTabs[pid] = tabs
  savePageTabs()
  render()
  return true
}
function moveHeaderLink(linkId, delta){
  const index = headerLinks.findIndex(link=>link.id===linkId)
  if(index<0) return false
  const nextIndex = index + delta
  if(nextIndex<0 || nextIndex>=headerLinks.length) return false
  const copy = headerLinks.slice()
  const [link] = copy.splice(index, 1)
  copy.splice(nextIndex, 0, link)
  headerLinks = copy
  saveHeaderLinks()
  renderLeftNav()
  return true
}
function deleteHeaderLink(id){
  const link = headerLinks.find(item=>item.id===id)
  if(!link) return false
  if(!confirm(`Delete link "${link.title}"?`)) return false
  headerLinks = headerLinks.filter(item=>item.id!==id)
  saveHeaderLinks()
  renderLeftNav()
  return true
}
function getHoldDialogModel(){
  if(!holdDialogState) return null

  if(holdDialogState.type==='page'){
    const page = pages.find(item=>item.id===holdDialogState.pageId)
    if(!page) return null
    const index = pages.findIndex(item=>item.id===page.id)
    const isSpecial = isProtectedPage(page.id)
    return {
      title: `Page: ${page.title}`,
      linkEditorVisible: false,
      linkTitle: '',
      linkUrl: '',
      pageRandomEditorVisible: !!page.isRandom,
      pageRandomUrl: page.randomPlaylistUrl || '',
      pageRangeStart: String(page.randomRangeStart || 1),
      pageRangeEnd: page.randomRangeEnd ? String(page.randomRangeEnd) : '',
      pageRangeReverse: !!page.randomReverse,
      pageRandomOrder: !!page.randomOrder,
      canEdit: !!page.isRandom,
      canMoveUp: index > 0,
      canMoveDown: index < pages.length - 1,
      canDelete: !isSpecial,
      randomVisible: !isSpecial,
      randomChecked: !isSpecial && !!page.isRandom,
      onToggleRandom: (checked)=>setPageRandomMode(page.id, checked),
      onEdit: ()=>{
        const applied = updateRandomPageSettings(
          page.id,
          holdPageRandomUrlInputEl ? holdPageRandomUrlInputEl.value : '',
          holdPageRangeStartInputEl ? holdPageRangeStartInputEl.value : '',
          holdPageRangeEndInputEl ? holdPageRangeEndInputEl.value : '',
          !!(holdPageReverseCheckboxEl && holdPageReverseCheckboxEl.checked),
          !!(holdPageRandomOrderCheckboxEl && holdPageRandomOrderCheckboxEl.checked)
        )
        if(!applied) return
        renderHoldDialog()
      },
      onMoveUp: ()=>{ movePage(page.id, -1); renderHoldDialog() },
      onMoveDown: ()=>{ movePage(page.id, 1); renderHoldDialog() },
      onDelete: ()=>{
        if(isSpecial) return
        if(!confirm(`Delete page "${page.title}" and all videos in it?`)) return
        closeHoldDialog()
        deletePage(page.id)
      }
    }
  }

  if(holdDialogState.type==='tab'){
    const pid = normalizePageId(holdDialogState.pageId)
    const tabs = getPageTabs(pid)
    const tab = tabs.find(item=>item.id===holdDialogState.tabId)
    if(!tab) return null
    const index = tabs.findIndex(item=>item.id===tab.id)
    return {
      title: `Tab: ${tab.title}`,
      pageRandomEditorVisible: false,
      canEdit: false,
      canMoveUp: index > 0,
      canMoveDown: index < tabs.length - 1,
      canDelete: tabs.length > 1,
      onEdit: null,
      onMoveUp: ()=>{ moveTabInPage(pid, tab.id, -1); renderHoldDialog() },
      onMoveDown: ()=>{ moveTabInPage(pid, tab.id, 1); renderHoldDialog() },
      onDelete: ()=>{
        if(!confirm(`Delete tab "${tab.title}"? Videos in it will move to another tab on this page.`)) return
        closeHoldDialog()
        deleteTabFromPage(pid, tab.id)
      }
    }
  }

  if(holdDialogState.type==='link'){
    const link = headerLinks.find(item=>item.id===holdDialogState.linkId)
    if(!link) return null
    const index = headerLinks.findIndex(item=>item.id===link.id)
    return {
      title: `Link: ${link.title}`,
      linkEditorVisible: true,
      linkTitle: link.title,
      linkUrl: link.url,
      pageRandomEditorVisible: false,
      canEdit: true,
      canMoveUp: index > 0,
      canMoveDown: index < headerLinks.length - 1,
      canDelete: true,
      randomVisible: false,
      randomChecked: false,
      onToggleRandom: null,
      onEdit: ()=>{
        const applied = updateHeaderLink(
          link.id,
          holdLinkTitleInputEl ? holdLinkTitleInputEl.value : '',
          holdLinkUrlInputEl ? holdLinkUrlInputEl.value : ''
        )
        if(!applied) return
        renderHoldDialog()
      },
      onMoveUp: ()=>{ moveHeaderLink(link.id, -1); renderHoldDialog() },
      onMoveDown: ()=>{ moveHeaderLink(link.id, 1); renderHoldDialog() },
      onDelete: ()=>{
        const deleted = deleteHeaderLink(link.id)
        if(deleted) closeHoldDialog()
      }
    }
  }

  return null
}
function renderHoldDialog(){
  if(!holdDialogEl || !holdDialogTitleEl || !holdLinkEditorEl || !holdLinkTitleInputEl || !holdLinkUrlInputEl || !holdPageRandomEditorEl || !holdPageRandomUrlInputEl || !holdPageRangeStartInputEl || !holdPageRangeEndInputEl || !holdPageReverseCheckboxEl || !holdPageRandomOrderCheckboxEl || !holdRandomRowEl || !holdRandomCheckboxEl || !holdEditBtn || !holdMoveUpBtn || !holdMoveDownBtn || !holdDeleteBtn) return
  const model = getHoldDialogModel()
  if(!model){
    closeHoldDialog()
    return
  }

  holdDialogTitleEl.textContent = model.title
  holdLinkEditorEl.classList.toggle('hidden', !model.linkEditorVisible)
  holdLinkTitleInputEl.value = model.linkEditorVisible ? (model.linkTitle || '') : ''
  holdLinkUrlInputEl.value = model.linkEditorVisible ? (model.linkUrl || '') : ''
  holdPageRandomEditorEl.classList.toggle('hidden', !model.pageRandomEditorVisible)
  holdPageRandomUrlInputEl.value = model.pageRandomEditorVisible ? (model.pageRandomUrl || '') : ''
  holdPageRangeStartInputEl.value = model.pageRandomEditorVisible ? (model.pageRangeStart || '1') : ''
  holdPageRangeEndInputEl.value = model.pageRandomEditorVisible ? (model.pageRangeEnd || '') : ''
  holdPageReverseCheckboxEl.checked = model.pageRandomEditorVisible ? !!model.pageRangeReverse : false
  holdPageRandomOrderCheckboxEl.checked = model.pageRandomEditorVisible ? !!model.pageRandomOrder : false
  holdEditBtn.disabled = !model.canEdit
  holdEditBtn.style.display = model.canEdit ? '' : 'none'
  holdEditBtn.textContent = (model.linkEditorVisible || model.pageRandomEditorVisible) ? 'Save changes' : 'Edit'
  holdMoveUpBtn.disabled = !model.canMoveUp
  holdMoveDownBtn.disabled = !model.canMoveDown
  holdDeleteBtn.disabled = !model.canDelete
  holdRandomRowEl.classList.toggle('hidden', !model.randomVisible)
  holdRandomCheckboxEl.checked = !!model.randomChecked
  holdRandomCheckboxEl.onchange = model.randomVisible && model.onToggleRandom
    ? ()=>{
        const applied = model.onToggleRandom(holdRandomCheckboxEl.checked)
        if(applied === false) holdRandomCheckboxEl.checked = !!model.randomChecked
        renderHoldDialog()
      }
    : null

  holdEditBtn.onclick = model.onEdit
  holdMoveUpBtn.onclick = model.onMoveUp
  holdMoveDownBtn.onclick = model.onMoveDown
  holdDeleteBtn.onclick = model.onDelete

  holdDialogEl.classList.remove('hidden')
  holdDialogEl.setAttribute('aria-hidden', 'false')
}
function openPageHoldDialog(pageId){
  holdDialogState = {type:'page', pageId: normalizePageId(pageId)}
  renderHoldDialog()
}
function openTabHoldDialog(pageId, tabId){
  holdDialogState = {type:'tab', pageId: normalizePageId(pageId), tabId: normalizeTabId(tabId)}
  renderHoldDialog()
}
function openLinkHoldDialog(linkId){
  holdDialogState = {type:'link', linkId}
  renderHoldDialog()
}

function normalizePageId(pageId){ return pageId || 'home' }
function normalizeTabId(tabId){ return tabId || 'default' }
function getPageTitle(pageId){ if(pageId==='home') return 'Home'; if(pageId===LIBRARY_PAGE_ID) return LIBRARY_PAGE_TITLE; if(pageId===GYM_PAGE_ID) return GYM_PAGE_TITLE; if(pageId===JOURNAL_PAGE_ID) return JOURNAL_PAGE_TITLE; if(pageId===CARBS_PAGE_ID) return CARBS_PAGE_TITLE; if(pageId===AUDIO_PAGE_ID) return AUDIO_PAGE_TITLE; const page = pages.find(item=>item.id===pageId); return page ? page.title : 'Home' }
function getDefaultTab(){ return {id:'default', title:'Main'} }
function getPageTabs(pageId){
  const pid = normalizePageId(pageId)
  const list = pageTabs[pid]
  if(Array.isArray(list) && list.length) return list
  const fallback = [getDefaultTab()]
  pageTabs[pid] = fallback
  savePageTabs()
  return fallback
}
function getActiveTabId(pageId){
  const pid = normalizePageId(pageId)
  const tabs = getPageTabs(pid)
  const selected = normalizeTabId(activeTabs[pid])
  const exists = tabs.some(tab=>tab.id===selected)
  if(exists) return selected
  const fallback = tabs[0].id
  activeTabs[pid] = fallback
  saveActiveTabs()
  return fallback
}
function setActiveTab(pageId, tabId){
  const pid = normalizePageId(pageId)
  saveScrollPositionForCurrentView()
  activeTabs[pid] = normalizeTabId(tabId)
  saveActiveTabs()
  dividerInsertMode = false
  render()
  requestAnimationFrame(restoreScrollPositionForCurrentView)
}
function getMusicFavoriteModeKey(pageId, tabId){
  return JSON.stringify([normalizePageId(pageId), normalizeTabId(tabId)])
}
function isMusicFavoriteModeEnabled(pageId, tabId){
  return musicFavoriteModeTabs.has(getMusicFavoriteModeKey(pageId, tabId))
}
function toggleMusicFavoriteMode(pageId, tabId){
  const key = getMusicFavoriteModeKey(pageId, tabId)
  if(musicFavoriteModeTabs.has(key)) musicFavoriteModeTabs.delete(key)
  else musicFavoriteModeTabs.add(key)
  musicPriorityFavoriteModeTabs.delete(key)
  render()
}
function isMusicPriorityFavoriteModeEnabled(pageId, tabId){
  return musicPriorityFavoriteModeTabs.has(getMusicFavoriteModeKey(pageId, tabId))
}
function toggleMusicPriorityFavoriteMode(pageId, tabId){
  const key = getMusicFavoriteModeKey(pageId, tabId)
  if(musicPriorityFavoriteModeTabs.has(key)) musicPriorityFavoriteModeTabs.delete(key)
  else musicPriorityFavoriteModeTabs.add(key)
  musicFavoriteModeTabs.delete(key)
  render()
}
function addTabToPage(pageId, title){
  const tabTitle = (title || '').trim()
  if(!tabTitle) return
  const pid = normalizePageId(pageId)
  const tabs = getPageTabs(pid).slice()
  const tab = {id: uid(), title: tabTitle}
  tabs.push(tab)
  pageTabs[pid] = tabs
  savePageTabs()
  setActiveTab(pid, tab.id)
}
function deleteTabFromPage(pageId, tabId){
  const pid = normalizePageId(pageId)
  const tid = normalizeTabId(tabId)
  const tabs = getPageTabs(pid).slice()
  if(tabs.length <= 1) return

  const nextTabs = tabs.filter(tab=>tab.id !== tid)
  if(nextTabs.length === tabs.length) return
  const fallbackTabId = nextTabs[0].id
  const existingSlot = getRandomPlaylistSlot(pid, tid)

  items = items.map(item=>{
    if(normalizePageId(item.pageId)!==pid || normalizeTabId(item.tabId)!==tid) return item
    return {...item, tabId: fallbackTabId}
  })

  if(existingSlot){
    if(!getRandomPlaylistSlot(pid, fallbackTabId)) setRandomPlaylistSlot(pid, fallbackTabId, existingSlot)
    delete randomPlaylistSlots[getRandomPlaylistKey(pid, tid)]
    saveRandomPlaylistSlots()
  }

  removeTabChronoSortForTab(pid, tid)
  removeTabThumbnailsHiddenForTab(pid, tid)

  pageTabs[pid] = nextTabs
  if(normalizeTabId(activeTabs[pid])===tid) activeTabs[pid] = fallbackTabId
  savePageTabs()
  saveActiveTabs()
  save()
  render()
}
function addPage(title){
  const pageTitle = (title || '').trim()
  if(!pageTitle) return
  const page = {id: uid(), title: pageTitle, created: new Date().toISOString()}
  pages.push(page)
  savePages()
  pageTabs[page.id] = [getDefaultTab()]
  activeTabs[page.id] = 'default'
  pageTitleFilters[page.id] = []
  savePageTabs()
  saveActiveTabs()
  savePageTitleFilters()
  setCurrentPage(page.id)
  renderLeftNav()
}
function makeCreateId(kind, title){
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 36) || kind
  return `create-${kind}-${slug}-${uid()}`
}
function addCreatePage(title){
  const pageTitle = (title || '').trim()
  if(!pageTitle) return
  const pageId = makeCreateId('page', pageTitle)
  const firstTab = {id:makeCreateId('tab', 'main'), title:'Main'}
  const page = {
    id:pageId,
    title:pageTitle,
    createdAt:new Date().toISOString(),
    tabs:[firstTab],
    activeTabId:firstTab.id
  }
  createPages.push(page)
  currentCreatePageId = page.id
  saveCreatePages()
  renderLeftNav()
  render()
}
function addCreateTab(page, title, kind='new'){
  const tabTitle = (title || '').trim()
  if(!tabTitle) return
  const tab = {id:makeCreateId('tab', tabTitle), title:tabTitle, kind, filmTitle:'', filmUrl:'', bookmarks:[]}
  page.tabs.push(tab)
  page.activeTabId = tab.id
  saveCreatePages()
  render()
}
function closeCreateDialog(){
  if(!createDialogEl) return
  createDialogEl.classList.add('hidden')
  createDialogEl.setAttribute('aria-hidden', 'true')
}
function openCreateDialog(title, contentNodes, actions){
  if(!createDialogEl || !createDialogTitleEl || !createDialogContentEl || !createDialogActionsEl) return
  createDialogTitleEl.textContent = title
  createDialogContentEl.replaceChildren(...contentNodes)
  createDialogActionsEl.replaceChildren(...actions)
  createDialogEl.classList.remove('hidden')
  createDialogEl.setAttribute('aria-hidden', 'false')
  const firstControl = createDialogContentEl.querySelector('input, button') || createDialogActionsEl.querySelector('button')
  if(firstControl) requestAnimationFrame(()=>firstControl.focus())
}
function createDialogButton(label, className, onClick){
  const button = document.createElement('button')
  button.type = 'button'
  button.className = className || ''
  button.textContent = label
  button.addEventListener('click', onClick)
  return button
}
function openCreateForm(title, fieldDefinitions, submitLabel, onSubmit){
  const fields = fieldDefinitions.map(definition=>{
    const label = document.createElement('label')
    label.className = 'create-dialog-field'
    const caption = document.createElement('span')
    caption.textContent = definition.label
    const input = document.createElement('input')
    input.type = definition.type || 'text'
    input.maxLength = definition.maxLength || 120
    input.value = definition.value || ''
    input.placeholder = definition.placeholder || ''
    input.autocomplete = definition.autocomplete || 'off'
    label.append(caption, input)
    return {label, input}
  })
  const submit = createDialogButton(submitLabel, 'create-dialog-primary', ()=>{
    const values = fields.map(field=>field.input.value.trim())
    const requiredField = fields.find((field, index)=>field.input.required && !values[index])
    if(requiredField){
      requiredField.input.focus()
      return
    }
    closeCreateDialog()
    onSubmit(...values)
  })
  const cancel = createDialogButton('Cancel', '', closeCreateDialog)
  fields.forEach((field, index)=>{
    field.input.required = !!fieldDefinitions[index].required
    field.input.addEventListener('keydown', event=>{
      if(event.key==='Enter') submit.click()
      if(event.key==='Escape') closeCreateDialog()
    })
  })
  openCreateDialog(title, fields.map(field=>field.label), [cancel, submit])
}
function chooseCreateTabKind(page, existingTab){
  const kindOptions = document.createElement('div')
  kindOptions.className = 'create-template-options'
  const addTab = (kind)=>{
    closeCreateDialog()
    if(existingTab){
      existingTab.kind = kind
      saveCreatePages()
      render()
      return
    }
    openCreateForm(kind==='film' ? 'Create film tab' : 'Create tab', [
      {label:'Tab title', placeholder:kind==='film' ? 'e.g. Film study' : 'e.g. Notes', required:true}
    ], 'Create tab', title=>addCreateTab(page, title, kind))
  }
  const filmOption = createDialogButton('Film tab', 'create-template-option', ()=>addTab('film'))
  const filmDescription = document.createElement('span')
  filmDescription.textContent = 'MP4 player with timestamp bookmarks'
  filmOption.appendChild(filmDescription)
  const newOption = createDialogButton('New tab', 'create-template-option', ()=>addTab('new'))
  const newDescription = document.createElement('span')
  newDescription.textContent = 'Start with a blank tab'
  newOption.appendChild(newDescription)
  kindOptions.append(filmOption, newOption)
  const cancel = createDialogButton('Cancel', '', closeCreateDialog)
  openCreateDialog(existingTab ? `Change "${existingTab.title}" tab` : 'Choose a tab type', [kindOptions], [cancel])
}
function deletePage(pageId){
  const pid = normalizePageId(pageId)
  if(pid === 'home' || isProtectedPage(pid)) return

  pages = pages.filter(page=>page.id !== pid)
  delete pageTabs[pid]
  delete activeTabs[pid]
  delete pageTitleFilters[pid]

  items = items.filter(item=>normalizePageId(item.pageId)!==pid)
  deleteRandomPlaylistSlotsForPage(pid)
  savedPageIds = savedPageIds.filter((id)=>id!==pid)
  saveSavedPageIds()
  removeTabChronoSortForPage(pid)
  removeTabThumbnailsHiddenForPage(pid)

  savePages()
  savePageTabs()
  saveActiveTabs()
  savePageTitleFilters()
  save()

  if(currentPageId===pid){
    setCurrentPage('home')
    return
  }
  renderLeftNav()
  render()
}
function ensurePageTabIntegrity(){
  let changedTabs = false
  let changedActive = false
  let changedItems = false
  let changedFilters = false
  let changedRandomPlaylists = false
  let changedSavedPages = false
  let changedTabChrono = false

  getPageTabs('home')
  getActiveTabId('home')

  const validPageIds = new Set(['home', LIBRARY_PAGE_ID, GYM_PAGE_ID, JOURNAL_PAGE_ID, CARBS_PAGE_ID, MUSIC_PAGE_ID, ...pages.map(page=>page.id)])

  Object.keys(pageTabs).forEach(pid=>{
    if(!validPageIds.has(pid)){
      delete pageTabs[pid]
      changedTabs = true
    }
  })

  Object.keys(activeTabs).forEach(pid=>{
    if(!validPageIds.has(pid)){
      delete activeTabs[pid]
      changedActive = true
    }
  })

  Object.keys(pageTitleFilters).forEach(pid=>{
    if(!validPageIds.has(pid) || pid==='home'){
      delete pageTitleFilters[pid]
      changedFilters = true
      return
    }
    const list = pageTitleFilters[pid]
    if(!Array.isArray(list)){
      pageTitleFilters[pid] = []
      changedFilters = true
      return
    }
    const cleaned = list.map(item=>normalizePhrase(item)).filter(Boolean)
    if(cleaned.length!==list.length || cleaned.some((item, index)=>item!==list[index])){
      pageTitleFilters[pid] = cleaned
      changedFilters = true
    }
  })

  pages.forEach(page=>{
    if(!Array.isArray(pageTitleFilters[page.id])){
      pageTitleFilters[page.id] = []
      changedFilters = true
    }
    if(page.id===LIBRARY_PAGE_ID && page.title !== LIBRARY_PAGE_TITLE){
      page.title = LIBRARY_PAGE_TITLE
      changedFilters = true
    }
    if(page.id===GYM_PAGE_ID && page.title !== GYM_PAGE_TITLE){
      page.title = GYM_PAGE_TITLE
      changedFilters = true
    }
    if(page.id===JOURNAL_PAGE_ID && page.title !== JOURNAL_PAGE_TITLE){
      page.title = JOURNAL_PAGE_TITLE
      changedFilters = true
    }
    if(page.id===CARBS_PAGE_ID && page.title !== CARBS_PAGE_TITLE){
      page.title = CARBS_PAGE_TITLE
      changedFilters = true
    }
    if(page.id===MUSIC_PAGE_ID && page.title !== MUSIC_PAGE_TITLE){
      page.title = MUSIC_PAGE_TITLE
      changedFilters = true
    }
  })

  Object.keys(randomPlaylistSlots).forEach((key)=>{
    const parts = key.split('::')
    const pid = normalizePageId(parts[0])
    const tid = normalizeTabId(parts[1])
    if(!validPageIds.has(pid) || pid === 'home'){
      delete randomPlaylistSlots[key]
      changedRandomPlaylists = true
      return
    }

    const tabs = pageTabs[pid] || [getDefaultTab()]
    const tabIds = new Set(tabs.map(tab=>tab.id))
    if(!tabIds.has(tid)){
      delete randomPlaylistSlots[key]
      changedRandomPlaylists = true
      return
    }

    const normalized = normalizeRandomPlaylistSlot(randomPlaylistSlots[key])
    if(!normalized){
      delete randomPlaylistSlots[key]
      changedRandomPlaylists = true
      return
    }

    const nextKey = getRandomPlaylistKey(pid, tid)
    if(nextKey !== key){
      delete randomPlaylistSlots[key]
      randomPlaylistSlots[nextKey] = normalized
      changedRandomPlaylists = true
      return
    }

    const same = JSON.stringify(randomPlaylistSlots[key]) === JSON.stringify(normalized)
    if(!same){
      randomPlaylistSlots[key] = normalized
      changedRandomPlaylists = true
    }
  })

  savedPageIds = savedPageIds.filter((pid)=>{
    const keep = validPageIds.has(normalizePageId(pid)) && !isProtectedPage(pid) && pid!=='home'
    if(!keep) changedSavedPages = true
    return keep
  })

  Object.keys(tabChronoSort).forEach((key)=>{
    const parts = key.split('::')
    const pid = normalizePageId(parts[0])
    const tid = normalizeTabId(parts[1])
    if(!validPageIds.has(pid)){
      delete tabChronoSort[key]
      changedTabChrono = true
      return
    }
    const tabs = pageTabs[pid] || [getDefaultTab()]
    const tabIds = new Set(tabs.map((tab)=>tab.id))
    if(!tabIds.has(tid)){
      delete tabChronoSort[key]
      changedTabChrono = true
      return
    }
    const normalized = tabChronoSort[key] === 'asc' ? 'asc' : 'desc'
    if(normalized !== tabChronoSort[key]){
      tabChronoSort[key] = normalized
      changedTabChrono = true
    }
  })

  validPageIds.forEach(pid=>{
    const tabs = pageTabs[pid]
    if(!Array.isArray(tabs) || !tabs.length){
      pageTabs[pid] = [getDefaultTab()]
      changedTabs = true
    }
    const tabIds = new Set(pageTabs[pid].map(tab=>tab.id))
    const activeId = normalizeTabId(activeTabs[pid])
    if(!tabIds.has(activeId)){
      activeTabs[pid] = pageTabs[pid][0].id
      changedActive = true
    }
  })

  items = items.map(item=>{
    const nextPageId = validPageIds.has(normalizePageId(item.pageId)) ? normalizePageId(item.pageId) : 'home'
    const tabs = pageTabs[nextPageId] || [getDefaultTab()]
    const tabIds = new Set(tabs.map(tab=>tab.id))
    const nextTabId = tabIds.has(normalizeTabId(item.tabId)) ? normalizeTabId(item.tabId) : tabs[0].id
    if(nextPageId===normalizePageId(item.pageId) && nextTabId===normalizeTabId(item.tabId)) return item
    changedItems = true
    return {...item, pageId: nextPageId, tabId: nextTabId}
  })

  if(changedTabs) savePageTabs()
  if(changedActive) saveActiveTabs()
  if(changedFilters) savePageTitleFilters()
  if(changedRandomPlaylists) saveRandomPlaylistSlots()
  if(changedSavedPages) saveSavedPageIds()
  if(changedTabChrono) saveTabChronoSort()
  if(changedItems) save()
}
function moveSelectedItemsToPage(pageId){
  const targetPageId = normalizePageId(pageId)
  const tabs = getPageTabs(targetPageId)
  let targetTabId = getActiveTabId(targetPageId)
  if(tabs.length > 1){
    const options = tabs.map((tab, index)=>`${index + 1}. ${tab.title}`).join('\n')
    const input = prompt(`Move selected videos to which tab?\n${options}`, '1')
    if(input===null) return
    const selectedIndex = Number(input) - 1
    if(!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= tabs.length) return
    targetTabId = tabs[selectedIndex].id
  }
  if(!selectedItemIds.size) return
  const movedIds = new Set(selectedItemIds)
  items = items.map(item=>movedIds.has(item.id) ? {...item, pageId: targetPageId, tabId: targetTabId} : item)
  selectedItemIds.clear()
  clearRangeFlags()
  editMode = false
  currentPageId = targetPageId
  items.filter(item=>movedIds.has(item.id)).forEach((item)=>enqueueItemChronologyHydration(item))
  save()
  renderLeftNav()
  render()
}
function moveSingleItemToPage(itemId, pageId){
  const targetPageId = normalizePageId(pageId)
  const tabs = getPageTabs(targetPageId)
  let targetTabId = getActiveTabId(targetPageId)

  if(tabs.length > 1){
    const options = tabs.map((tab, index)=>`${index + 1}. ${tab.title}`).join('\n')
    const input = prompt(`Move to which tab?\n${options}`, '1')
    if(input===null) return false
    const selectedIndex = Number(input) - 1
    if(!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= tabs.length) return false
    targetTabId = tabs[selectedIndex].id
  }

  let moved = false
  let movedItem = null
  items = items.map((item)=>{
    if(item.id !== itemId) return item
    moved = true
    movedItem = {...item, pageId: targetPageId, tabId: targetTabId}
    return movedItem
  })
  if(!moved) return false

  if(movedItem) enqueueItemChronologyHydration(movedItem)
  save()
  render()
  return true
}
function manageItemWithPrompt(itemId){
  const item = items.find((entry)=>entry.id===itemId)
  if(!item) return

  const action = prompt('Manage link: type rename, delete, or move', 'rename')
  if(!action) return
  const next = action.trim().toLowerCase()

  if(next==='rename' || next==='edit'){
    const nextTitle = prompt('Rename title', item.title || item.url)
    if(nextTitle===null) return
    const trimmed = nextTitle.trim()
    if(!trimmed) return
    item.title = trimmed
    save()
    render()
    return
  }

  if(next==='delete'){
    if(confirm('Delete this link?')) removeItem(itemId)
    return
  }

  if(next==='move'){
    const options = ['home', ...pages.filter((page)=>!isLibraryPage(page.id)).map((page)=>page.id)]
    const labels = ['1. Home', ...pages.filter((page)=>!isLibraryPage(page.id)).map((page, index)=>`${index + 2}. ${page.title}`)]
    const input = prompt(`Move to which page?\n${labels.join('\n')}`, '1')
    if(input===null) return
    const index = Number(input) - 1
    if(!Number.isInteger(index) || index < 0 || index >= options.length) return
    const moved = moveSingleItemToPage(itemId, options[index])
    if(moved && isLibraryPage(currentPageId)) render()
  }
}
function toggleEditMode(){
  pageDeleteMode = false
  deleteMode = false
  editMode = !editMode
  if(!editMode) selectedItemIds.clear()
  clearRangeFlags()
  syncPageDeleteModeButton()
  render()
}
function toggleDeleteMode(){
  editMode = false
  pageDeleteMode = false
  deleteMode = !deleteMode
  selectedItemIds.clear()
  clearRangeFlags()
  syncPageDeleteModeButton()
  render()
}
function togglePageDeleteMode(){
  if(currentPageId==='home') return
  editMode = false
  deleteMode = false
  pageDeleteMode = !pageDeleteMode
  selectedItemIds.clear()
  clearRangeFlags()
  syncPageDeleteModeButton()
  renderLeftNav()
  render()
}
function toggleGymDeleteMode(){
  if(!isGymPage(currentPageId)) return
  editMode = false
  deleteMode = false
  pageDeleteMode = false
  gymDeleteMode = !gymDeleteMode
  selectedItemIds.clear()
  clearRangeFlags()
  render()
}
function syncPageDeleteModeButton(){
  if(!deletePageItemsBtn) return
  const enabled = currentPageId!=='home'
  deletePageItemsBtn.disabled = !enabled
  deletePageItemsBtn.classList.toggle('selected', pageDeleteMode)
  deletePageItemsBtn.title = enabled
    ? (pageDeleteMode ? 'Delete mode ON for this page' : 'Delete mode for page items')
    : 'Open a page to delete its items'
}
function selectItem(id, list){
  if(!selectedItemIds.has(id)){
    selectedItemIds.add(id)
    render()
    return
  }

  if(!rangeFlagStartId){
    rangeFlagStartId = id
    rangeFlagEndId = null
    render()
    return
  }

  if(rangeFlagStartId===id && !rangeFlagEndId){
    rangeFlagStartId = null
    render()
    return
  }

  if(!rangeFlagEndId){
    rangeFlagEndId = id
    applyRangeSelectionFromList(list)
    render()
    return
  }

  rangeFlagStartId = id
  rangeFlagEndId = null
  render()
}
function setCurrentPage(pageId){
  closeHoldDialog()
  const pid = normalizePageId(pageId)
  const known = pid === 'home' || pages.some(page=>page.id===pid)
  if(titleFilterOverlayPageId && titleFilterOverlayPageId!==pid) titleFilterOverlayPageId = null
  saveScrollPositionForCurrentView()
  dividerInsertMode = false
  currentPageId = known ? pid : 'home'
  document.body.classList.add('mobile-page-open')
  saveCurrentPageId()
  if(isMusicPage(currentPageId)) warmMusicYouTubePlayer()
  savedPagesPanelOpen = false
  getPageTabs(currentPageId)
  getActiveTabId(currentPageId)
  editMode = false
  deleteMode = false
  pageDeleteMode = false
  gymDeleteMode = false
  selectedItemIds.clear()
  clearRangeFlags()
  renderLeftNav()
  syncPageDeleteModeButton()
  render()
  requestAnimationFrame(restoreScrollPositionForCurrentView)
}

function extractVideoId(url){
  try{
    const u = new URL(url)
    if(u.hostname.includes('youtube')){
      if(u.searchParams.has('v')) return u.searchParams.get('v')
      const parts = u.pathname.split('/')
      return parts.pop() || parts.pop()
    }
    return null
  }catch(e){return null}
}

function isYouTubeUrl(url){
  try{
    const host = new URL(url).hostname.replace(/^www\./, '')
    return host === 'youtube.com' || host.endsWith('.youtube.com') || host === 'youtu.be'
  }catch(e){
    return false
  }
}

function parseDurationTextToSeconds(value){
  const raw = (value || '').trim()
  if(!raw) return 0
  const match = raw.match(/^(\d{1,3}:)?\d{1,2}:\d{2}$/)
  if(!match) return 0
  const parts = raw.split(':').map((part)=>Number(part))
  if(parts.some((part)=>!Number.isFinite(part) || part < 0)) return 0
  if(parts.length===2){
    const [m, s] = parts
    if(s > 59) return 0
    return (m * 60) + s
  }
  const [h, m, s] = parts
  if(m > 59 || s > 59) return 0
  return (h * 3600) + (m * 60) + s
}

function getSavedLinkDurationSeconds(link){
  const direct = Number(link && link.durationSeconds)
  if(Number.isFinite(direct) && direct > 0) return Math.round(direct)

  const title = (link && typeof link.title==='string') ? link.title : ''
  const matches = title.match(/\b(?:\d{1,3}:)?\d{1,2}:\d{2}\b/g) || []
  let maxSeconds = 0
  matches.forEach((token)=>{
    const seconds = parseDurationTextToSeconds(token)
    if(seconds > maxSeconds) maxSeconds = seconds
  })
  return maxSeconds
}

function isLongSavedVideo(link){
  if(!link || !isYouTubeUrl(link.url)) return false
  return getSavedLinkDurationSeconds(link) >= (20 * 60)
}

function makeThumbUrl(vid){ return `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` }

function isDividerItem(item){ return item && item.type === 'divider' }

function addDividerBeforeItem(targetItemId){
  const target = items.find(item=>item.id===targetItemId)
  if(!target || isDividerItem(target)) return false
  const divider = {
    id: uid(),
    type: 'divider',
    pageId: normalizePageId(target.pageId),
    tabId: normalizeTabId(target.tabId),
    anchorId: target.id,
    created: new Date().toISOString()
  }
  items.unshift(divider)
  save()
  return true
}

function buildChronologicalListWithDividers(list, chronologicalOrder = 'desc', timeResolver = itemChronologyMs, itemComparator = null){
  const dividersByAnchor = new Map()
  const orphans = []
  const videos = list.filter(item=>!isDividerItem(item))

  const sortedVideos = videos.slice().sort(itemComparator || ((a, b)=>{
    const aSafe = timeResolver(a)
    const bSafe = timeResolver(b)
    return chronologicalOrder === 'asc' ? (aSafe - bSafe) : (bSafe - aSafe)
  }))

  list
    .filter(item=>isDividerItem(item))
    .forEach((divider)=>{
      const anchorId = divider.anchorId || ''
      if(!anchorId || !sortedVideos.some(video=>video.id===anchorId)){
        orphans.push(divider)
        return
      }
      if(!dividersByAnchor.has(anchorId)) dividersByAnchor.set(anchorId, [])
      dividersByAnchor.get(anchorId).push(divider)
    })

  const merged = []
  if(orphans.length) merged.push(...orphans)
  sortedVideos.forEach((video)=>{
    const attached = dividersByAnchor.get(video.id) || []
    if(attached.length) merged.push(...attached)
    merged.push(video)
  })
  return merged
}

function addItem({url,title,videoId,favorite=false,pageId='home',tabId='default',created=new Date().toISOString(),publishedAt='',channelName='',channelHandle='',note='',gymOld=false,startSeconds=0}){
  const id = uid()
  const normalizedUrl = normalizeUrl(url)
  if(!normalizedUrl) return
  const item = {
    id,
    url: normalizedUrl,
    title: title || normalizedUrl,
    videoId: videoId || extractVideoId(normalizedUrl) || null,
    favorite,
    pageId: normalizePageId(pageId),
    tabId: normalizeTabId(tabId),
    created,
    publishedAt: publishedAt || '',
    channelName: channelName || '',
    channelHandle: channelHandle || '',
    note: note || '',
    gymOld: gymOld === true,
    startSeconds: Number.isInteger(Number(startSeconds)) && Number(startSeconds) > 0 ? Number(startSeconds) : 0
  }
  if(itemMatchesGymChannel(item) && item.pageId==='home'){
    item.pageId = GYM_PAGE_ID
    item.tabId = getActiveTabId(GYM_PAGE_ID)
  }
  items.unshift(item)
  save()
  enqueueItemChronologyHydration(item)
  render()
}

function renderPreservingSectionScroll(){
  if(!sections){
    render()
    return
  }
  const prevTop = Number(sections.scrollTop) || 0
  render()
  sections.scrollTop = prevTop
  requestAnimationFrame(()=>{
    sections.scrollTop = prevTop
  })
}

function removeItem(id){
  items = items.filter(i=>i.id!==id)
  musicQueueIds = musicQueueIds.filter((itemId)=>itemId!==id)
  musicQueueFullItemIds = musicQueueFullItemIds.filter((itemId)=>itemId!==id)
  saveMusicQueue()
  selectedItemIds.delete(id)
  save()
  renderPreservingSectionScroll()
}

function deleteSelectedItems(){
  if(!selectedItemIds.size) return false
  const selectedIds = Array.from(selectedItemIds)
  items = items.filter((item)=>!selectedIds.includes(item.id))
  musicQueueIds = musicQueueIds.filter((itemId)=>!selectedIds.includes(itemId))
  musicQueueFullItemIds = musicQueueFullItemIds.filter((itemId)=>!selectedIds.includes(itemId))
  saveMusicQueue()
  selectedItemIds.clear()
  save()
  renderPreservingSectionScroll()
  return true
}

function loadMusicQueue(){
  try{
    const parsed = JSON.parse(localStorage.getItem(MUSIC_QUEUE_KEY) || '[]')
    return Array.isArray(parsed)
      ? Array.from(new Set(parsed.filter((itemId)=>typeof itemId === 'string' && itemId)))
      : []
  }catch(e){
    return []
  }
}

function loadMusicQueueFullItemIds(){
  try{
    const parsed = JSON.parse(localStorage.getItem(MUSIC_QUEUE_FULL_ITEMS_KEY) || '[]')
    return Array.isArray(parsed)
      ? Array.from(new Set(parsed.filter((itemId)=>typeof itemId === 'string' && itemId)))
      : []
  }catch(e){
    return []
  }
}

function saveMusicQueue(){
  localStorage.setItem(MUSIC_QUEUE_KEY, JSON.stringify(musicQueueIds))
  musicQueueFullItemIds = musicQueueFullItemIds.filter((itemId)=>musicQueueIds.includes(itemId))
  localStorage.setItem(MUSIC_QUEUE_FULL_ITEMS_KEY, JSON.stringify(musicQueueFullItemIds))
}

function getMusicQueuePlaybackMode(itemId){
  return musicQueueFullItemIds.includes(itemId) ? 'full' : 'saved'
}

function getMusicQueueItems(){
  return musicQueueIds
    .map((itemId)=>{
      const item = items.find((entry)=>entry.id===itemId)
      return item ? {...item, queuePlaybackMode:getMusicQueuePlaybackMode(itemId)} : null
    })
    .filter((item)=>item && isMusicPage(item.pageId))
}

function moveMusicQueueItem(queueIds, itemId, direction){
  const currentIndex = queueIds.indexOf(itemId)
  const nextIndex = currentIndex + (direction === -1 ? -1 : 1)
  if(currentIndex < 0 || nextIndex < 0 || nextIndex >= queueIds.length) return queueIds.slice()
  const moved = queueIds.slice()
  ;[moved[currentIndex], moved[nextIndex]] = [moved[nextIndex], moved[currentIndex]]
  return moved
}

function removeMusicQueueItem(queueIds, itemId){
  return queueIds.filter((queuedId)=>queuedId !== itemId)
}

function addMusicItemToQueue(item, playbackMode='saved'){
  if(!item || !isMusicPage(item.pageId)) return
  const alreadyQueued = musicQueueIds.includes(item.id)
  const wasFullItem = musicQueueFullItemIds.includes(item.id)
  if(!alreadyQueued) musicQueueIds.push(item.id)
  if(playbackMode === 'full'){
    if(!wasFullItem) musicQueueFullItemIds.push(item.id)
  }else{
    musicQueueFullItemIds = musicQueueFullItemIds.filter((itemId)=>itemId!==item.id)
  }
  saveMusicQueue()
  if(!alreadyQueued || wasFullItem !== (playbackMode === 'full')) renderPreservingSectionScroll()
}

function clearMusicQueue(){
  musicQueueMode = false
  musicQueueIds = []
  musicQueueFullItemIds = []
  saveMusicQueue()
  musicQueuePreparationVersion += 1
  musicQueuePlayerPreparing = false
  clearMusicZonePlayback()
  musicQueuePlaybackItems = []
  musicQueuePlaybackIndex = -1
  musicQueueAwaitingStartIndex = false
  musicQueueUsingIframeFallback = false
  musicQueueCurrentItemId = null
  if(musicYouTubePlayerReady && musicYouTubePlayer) musicYouTubePlayer.stopVideo()
  else if(musicPlayerFrameEl) musicPlayerFrameEl.src = ''
  if(musicPlayerOverlayEl && !musicPlayerOverlayEl.classList.contains('hidden') && musicQueuePreviewEl && !musicQueuePreviewEl.classList.contains('hidden')){
    musicPlayerTitleEl.textContent = 'Music queue (0)'
    renderMusicQueuePreview()
  }
  renderPreservingSectionScroll()
}

function moveItemToTopWithinPageTab(list, itemId, pageId, tabId){
  const item = list.find((entry)=>entry.id===itemId)
  if(!item) return list.slice()
  const matchesTab = (entry)=>normalizePageId(entry.pageId)===normalizePageId(pageId)
    && normalizeTabId(entry.tabId)===normalizeTabId(tabId)
  const remaining = list.filter((entry)=>entry.id!==itemId)
  const firstTabItemIndex = remaining.findIndex(matchesTab)
  remaining.splice(firstTabItemIndex < 0 ? remaining.length : firstTabItemIndex, 0, item)
  return remaining
}

function getMusicFavoriteGroup(item){
  if(!item || item.favorite !== true) return 0
  return item.musicFavoriteGroup === 2 ? 2 : 1
}

function getMusicFavoriteBoundary(list, index){
  if(getMusicFavoriteGroup(list[index]) !== 2) return {start:false, end:false}
  return {
    start:index === 0 || getMusicFavoriteGroup(list[index - 1]) !== 2,
    end:index === list.length - 1 || getMusicFavoriteGroup(list[index + 1]) !== 2
  }
}

function sortMusicItemsByFavoriteGroup(list){
  const favorites = []
  const priorityFavorites = []
  const others = []
  list.forEach((item)=>{
    const group = getMusicFavoriteGroup(item)
    if(group === 1) favorites.push(item)
    else if(group === 2) priorityFavorites.push(item)
    else others.push(item)
  })
  return [...favorites, ...priorityFavorites, ...others]
}

function moveMusicItemToTopOfFavoriteGroup(list, itemId, pageId, tabId, group){
  const item = list.find((entry)=>entry.id===itemId)
  if(!item) return list.slice()
  const matchesTab = (entry)=>normalizePageId(entry.pageId)===normalizePageId(pageId)
    && normalizeTabId(entry.tabId)===normalizeTabId(tabId)
  const remaining = list.filter((entry)=>entry.id!==itemId)
  let insertionIndex = remaining.findIndex((entry)=>matchesTab(entry) && getMusicFavoriteGroup(entry)===group)
  if(insertionIndex < 0 && group === 2){
    insertionIndex = remaining.findIndex((entry)=>matchesTab(entry))
  }else if(insertionIndex < 0 && group === 1){
    const priorityIndices = remaining
      .map((entry, index)=>matchesTab(entry) && getMusicFavoriteGroup(entry)===2 ? index : -1)
      .filter((index)=>index >= 0)
    if(priorityIndices.length) insertionIndex = priorityIndices[priorityIndices.length - 1] + 1
    else insertionIndex = remaining.findIndex((entry)=>matchesTab(entry))
  }
  remaining.splice(insertionIndex < 0 ? remaining.length : insertionIndex, 0, item)
  return remaining
}

function promoteMusicItemToFavoriteGroup(item, group){
  if(!item) return
  item.favorite = true
  if(group === 2) item.musicFavoriteGroup = 2
  else delete item.musicFavoriteGroup
  items = moveMusicItemToTopOfFavoriteGroup(items, item.id, item.pageId, item.tabId, group)
  save()
  renderPreservingSectionScroll()
}

function handleDeleteButtonClick(){
  if(editMode && selectedItemIds.size){
    deleteSelectedItems()
    editMode = false
    deleteMode = false
    pageDeleteMode = false
    clearRangeFlags()
    render()
    return
  }
  toggleDeleteMode()
}

function toggleFav(id){ const it = items.find(i=>i.id===id); if(!it) return; it.favorite=!it.favorite; delete it.musicFavoriteGroup; save(); render() }

function parseMusicStartTime(value){
  const input = (value || '').trim()
  if(!input) return 0
  if(/^\d+$/.test(input)) return Number(input)
  if(!/^\d+(?::\d{1,2}){1,2}$/.test(input)) return null
  const parts = input.split(':').map(Number)
  if(parts.slice(1).some((part)=>part > 59)) return null
  return parts.length===3 ? parts[0] * 3600 + parts[1] * 60 + parts[2] : parts[0] * 60 + parts[1]
}

function formatMusicStartTime(seconds){
  const safe = Math.max(0, Math.floor(Number(seconds) || 0))
  const minutes = Math.floor(safe / 60)
  const remainingSeconds = safe % 60
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

function formatMusicDuration(seconds){
  const safe = Math.max(0, Math.floor(Number(seconds) || 0))
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, '0')}`
}

function getMusicZones(item){
  if(!item || !Array.isArray(item.zones)) return []
  return item.zones.filter((zone)=>{
    if(!zone || !Number.isInteger(zone.startSeconds) || zone.startSeconds < 0) return false
    if(zone.endSeconds === null || zone.endSeconds === undefined || zone.endSeconds === '') return true
    return Number.isInteger(zone.endSeconds) && zone.endSeconds > zone.startSeconds
  }).map((zone)=>({
    startSeconds:zone.startSeconds,
    endSeconds:zone.endSeconds === null || zone.endSeconds === undefined || zone.endSeconds === ''
      ? null
      : zone.endSeconds
  }))
}

function getMusicPlaybackSegments(item){
  if(item && item.queuePlaybackMode === 'full'){
    return [{startSeconds:0,endSeconds:null}]
  }
  const zones = getMusicZones(item)
  return zones.length
    ? zones
    : [{startSeconds:Math.max(0, Number(item && item.startSeconds) || 0), endSeconds:null}]
}

function createMusicZoneRow(zone={}, index=1){
  const row = document.createElement('div')
  row.className = 'music-zone-row'
  const heading = document.createElement('strong')
  heading.className = 'music-zone-label'
  heading.textContent = `Zone ${index}`
  const startLabel = document.createElement('label')
  startLabel.className = 'hold-link-field'
  const startText = document.createElement('span')
  startText.textContent = 'Start'
  const startInput = document.createElement('input')
  startInput.type = 'text'
  startInput.inputMode = 'text'
  startInput.autocomplete = 'off'
  startInput.placeholder = '0:10'
  startInput.setAttribute('aria-label', 'Zone start time')
  startInput.value = Number.isInteger(Number(zone.startSeconds))
    ? formatMusicStartTime(zone.startSeconds)
    : ''
  startLabel.append(startText, startInput)

  const endLabel = document.createElement('label')
  endLabel.className = 'hold-link-field'
  const endText = document.createElement('span')
  endText.textContent = 'End'
  const endInput = document.createElement('input')
  endInput.type = 'text'
  endInput.inputMode = 'text'
  endInput.autocomplete = 'off'
  endInput.placeholder = '0:40'
  endInput.setAttribute('aria-label', 'Zone end time')
  endInput.value = zone.endSeconds === null || zone.endSeconds === undefined
    ? ''
    : formatMusicStartTime(zone.endSeconds)
  endLabel.append(endText, endInput)

  const removeButton = document.createElement('button')
  removeButton.type = 'button'
  removeButton.className = 'music-zone-remove'
  removeButton.textContent = '×'
  removeButton.title = `Remove zone ${index}`
  removeButton.setAttribute('aria-label', removeButton.title)
  removeButton.addEventListener('click', ()=>{
    row.remove()
    musicZonesListEl.querySelectorAll('.music-zone-row').forEach((zoneRow, zoneIndex)=>{
      const zoneNumber = zoneIndex + 1
      zoneRow.querySelector('.music-zone-label').textContent = `Zone ${zoneNumber}`
      const removeZoneButton = zoneRow.querySelector('.music-zone-remove')
      removeZoneButton.title = `Remove zone ${zoneNumber}`
      removeZoneButton.setAttribute('aria-label', removeZoneButton.title)
    })
  })
  row.append(heading, startLabel, endLabel, removeButton)
  return row
}

function renderMusicZones(zones){
  if(!musicZonesListEl) return
  musicZonesListEl.replaceChildren()
  getMusicZones({zones}).forEach((zone, index)=>musicZonesListEl.appendChild(createMusicZoneRow(zone, index + 1)))
}

function openMusicItemDialog(item){
  if(!musicItemDialogEl || !item) return
  musicDialogItemId = item.id
  musicStartTimeInputEl.value = item.startSeconds ? formatMusicStartTime(item.startSeconds) : ''
  renderMusicZones(item.zones)
  musicFavoriteCheckboxEl.checked = item.favorite === true
  musicItemDialogEl.classList.remove('hidden')
  musicItemDialogEl.setAttribute('aria-hidden', 'false')
  musicStartTimeInputEl.focus()
}

function closeMusicItemDialog(){
  if(!musicItemDialogEl) return
  musicDialogItemId = null
  musicItemDialogEl.classList.add('hidden')
  musicItemDialogEl.setAttribute('aria-hidden', 'true')
}

function saveMusicItemSettings(){
  const item = items.find((entry)=>entry.id===musicDialogItemId)
  if(!item) return closeMusicItemDialog()
  const startSeconds = parseMusicStartTime(musicStartTimeInputEl.value)
  if(startSeconds === null){
    musicStartTimeInputEl.setCustomValidity('Use seconds, mm:ss, or hh:mm:ss.')
    musicStartTimeInputEl.reportValidity()
    return
  }
  musicStartTimeInputEl.setCustomValidity('')
  const zones = []
  for(const row of musicZonesListEl.querySelectorAll('.music-zone-row')){
    const [startInput, endInput] = row.querySelectorAll('input')
    startInput.setCustomValidity('')
    endInput.setCustomValidity('')
    const startValue = startInput.value.trim()
    const endValue = endInput.value.trim()
    const zoneStart = parseMusicStartTime(startValue)
    const zoneEnd = endValue ? parseMusicStartTime(endValue) : null
    if(!startValue || zoneStart === null){
      startInput.setCustomValidity('Enter a valid zone start time.')
      startInput.reportValidity()
      return
    }
    if(endValue && (zoneEnd === null || zoneEnd <= zoneStart)){
      endInput.setCustomValidity('Zone end time must be later than its start.')
      endInput.reportValidity()
      return
    }
    zones.push({startSeconds:zoneStart, endSeconds:zoneEnd})
  }
  item.startSeconds = startSeconds
  item.zones = zones
  const wasFavorite = item.favorite === true
  item.favorite = musicFavoriteCheckboxEl.checked
  if(!item.favorite || !wasFavorite) delete item.musicFavoriteGroup
  save()
  closeMusicItemDialog()
  render()
}

function getMusicEmbedUrl(item, seconds=0){
  const videoId = getMusicVideoId(item)
  if(!videoId) return ''
  const start = Math.max(0, Math.floor(Number(seconds) || 0))
  const params = new URLSearchParams({autoplay:'1', start:String(start)})
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`
}

function getMusicVideoId(item){
  const videoId = item && (item.videoId || extractVideoId(item.url))
  if(videoId) return videoId
  if(item && item.url){
    try{
      const url = new URL(item.url)
      if(url.hostname.replace(/^www\./, '') === 'youtu.be'){
        return url.pathname.split('/').filter(Boolean)[0] || null
      }
    }catch(e){}
  }
  return null
}

function getMusicQueueEmbedUrl(queueItems, startIndex=0){
  const videos = queueItems
    .map((item)=>({item, videoId:getMusicVideoId(item)}))
  if(!videos.length || videos.some((video)=>!video.videoId)) return ''
  const startAt = Math.max(0, Math.min(videos.length - 1, Math.floor(Number(startIndex) || 0)))
  const currentVideo = videos[startAt]
  const params = new URLSearchParams({
    autoplay:'1',
    start:String(currentVideo.item.queuePlaybackMode === 'full'
      ? 0
      : Math.max(0, Number(currentVideo.item.startSeconds) || 0))
  })
  params.set('playlist', videos.slice(startAt).map((video)=>video.videoId).join(','))
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(currentVideo.videoId)}?${params.toString()}`
}

function loadMusicYouTubeApi(){
  if(window.YT && window.YT.Player) return Promise.resolve()
  if(musicYouTubeApiPromise) return musicYouTubeApiPromise
  musicYouTubeApiPromise = new Promise((resolve, reject)=>{
    const previousCallback = window.onYouTubeIframeAPIReady
    const resetCallback = ()=>{
      if(window.onYouTubeIframeAPIReady === handleReady) window.onYouTubeIframeAPIReady = previousCallback
    }
    const fail = (error)=>{
      clearTimeout(timeoutHandle)
      resetCallback()
      musicYouTubeApiPromise = null
      reject(error)
    }
    const timeoutHandle = setTimeout(()=>{
      fail(new Error('YouTube player API timed out'))
    }, 15000)
    const handleReady = ()=>{
      clearTimeout(timeoutHandle)
      resetCallback()
      try{
        if(typeof previousCallback === 'function') previousCallback()
      }finally{
        resolve()
      }
    }
    window.onYouTubeIframeAPIReady = handleReady

    let script = document.querySelector('script[data-music-youtube-api]')
    if(!script){
      script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.dataset.musicYoutubeApi = 'true'
      script.onerror = ()=>{
        script.remove()
        fail(new Error('Could not load the YouTube player API'))
      }
      document.head.appendChild(script)
    }
  })
  return musicYouTubeApiPromise
}

async function ensureMusicYouTubePlayer(videoId){
  await loadMusicYouTubeApi()
  if(musicYouTubePlayerReady && musicYouTubePlayer) return musicYouTubePlayer
  if(!musicYouTubePlayerCreatePromise){
    if(!videoId) throw new Error('A video ID is required to initialize the YouTube player')
    musicYouTubePlayerCreatePromise = new Promise((resolve, reject)=>{
      const timeoutHandle = setTimeout(()=>{
        musicYouTubePlayerCreatePromise = null
        reject(new Error('YouTube player initialization timed out'))
      }, 15000)
      try{
        const playerVars = {autoplay:0, enablejsapi:1}
        const embedUrl = new URL(`https://www.youtube.com/embed/${encodeURIComponent(videoId)}`)
        embedUrl.searchParams.set('enablejsapi', '1')
        if(window.location.origin && window.location.origin !== 'null'){
          playerVars.origin = window.location.origin
          embedUrl.searchParams.set('origin', window.location.origin)
        }
        musicPlayerFrameEl.src = embedUrl.href
        musicYouTubePlayer = new window.YT.Player('music-player-frame', {
          playerVars,
          events:{
            onReady:()=>{
              clearTimeout(timeoutHandle)
              musicYouTubePlayerReady = true
              musicYouTubePlayerCreatePromise = null
              resolve(musicYouTubePlayer)
            },
            onStateChange:handleMusicQueuePlayerStateChange,
            onError:handleMusicQueuePlayerError
          }
        })
      }catch(error){
        clearTimeout(timeoutHandle)
        musicYouTubePlayerCreatePromise = null
        reject(error)
      }
    })
  }
  return musicYouTubePlayerCreatePromise
}

function warmMusicYouTubePlayer(){
  if(musicYouTubePlayerReady || musicYouTubePlayerCreatePromise) return
  loadMusicYouTubeApi().catch((error)=>{
    console.error('Could not pre-initialize the YouTube player on the Music page:', error)
  })
}

async function prepareMusicQueuePlayer(){
  if(!musicQueueStatusEl || !musicQueuePlayBtn) return
  const preparationVersion = ++musicQueuePreparationVersion
  musicQueuePlayerPreparing = true
  musicQueueStatusEl.textContent = 'Preparing the YouTube player…'
  const hasPlayableItems = getMusicQueueItems().some((item)=>getMusicVideoId(item))
  musicQueuePlayBtn.disabled = true
  musicQueueStartFirstBtn.disabled = true
  try{
    if(musicQueuePlaybackIndex >= 0 && musicQueueUsingIframeFallback){
      musicQueuePlayerPreparing = false
      const hasPlayableItems = getMusicQueueItems().some((item)=>getMusicVideoId(item))
      musicQueuePlayBtn.disabled = !hasPlayableItems
      musicQueueStartFirstBtn.disabled = !hasPlayableItems
      return
    }
    const firstPlayableItem = getMusicQueueItems().find((item)=>getMusicVideoId(item))
    if(firstPlayableItem) await ensureMusicYouTubePlayer(getMusicVideoId(firstPlayableItem))
    else await loadMusicYouTubeApi()
    if(preparationVersion !== musicQueuePreparationVersion
      || musicPlayerOverlayEl.classList.contains('hidden')
      || musicQueuePreviewEl.classList.contains('hidden')) return
    const queueItems = getMusicQueueItems()
    musicQueuePlayerPreparing = false
    musicQueueStatusEl.textContent = musicQueuePlaybackIndex >= 0
      ? `Playing ${musicQueuePlaybackIndex + 1} of ${musicQueuePlaybackItems.length}`
      : (queueItems.length
        ? 'Click a video to move it up; right-click to move it down.'
        : 'Your queue is empty. Turn on queue mode and click music videos to add them.')
    musicQueuePlayBtn.disabled = !queueItems.some((item)=>getMusicVideoId(item))
    musicQueueStartFirstBtn.disabled = musicQueuePlayBtn.disabled
  }catch(error){
    if(preparationVersion !== musicQueuePreparationVersion) return
    console.error('Could not prepare the music queue player:', error)
    musicQueuePlayerPreparing = false
    musicQueueStatusEl.textContent = getMusicQueueItems().length
      ? 'Player API unavailable; the queue will use YouTube’s embedded playlist.'
      : 'The YouTube player could not be loaded. Close and reopen the queue to retry.'
    const hasPlayableItems = getMusicQueueItems().some((item)=>getMusicVideoId(item))
    musicQueuePlayBtn.disabled = !hasPlayableItems
    musicQueueStartFirstBtn.disabled = !hasPlayableItems
  }
}

function renderMusicQueuePreview(){
  if(!musicQueueItemsEl || !musicQueueStatusEl || !musicQueuePlayBtn) return
  const queueItems = getMusicQueueItems()
  const validIds = queueItems.map((item)=>item.id)
  if(validIds.length !== musicQueueIds.length || validIds.some((itemId, index)=>itemId !== musicQueueIds[index])){
    musicQueueIds = validIds
    saveMusicQueue()
  }
  musicQueueItemsEl.replaceChildren()
  queueItems.forEach((item, index)=>{
    const itemRow = document.createElement('div')
    itemRow.className = 'music-queue-item-row'
    const row = document.createElement('button')
    row.type = 'button'
    row.className = 'music-queue-item'
    row.disabled = musicQueuePlaybackIndex >= 0
    const isPlaying = item.id === musicQueueCurrentItemId
      && musicQueuePlaybackIndex >= 0
      && !musicQueueUsingIframeFallback
    row.classList.toggle('is-playing', isPlaying)
    const duration = Number(item.durationSeconds) > 0
      ? formatMusicDuration(item.durationSeconds)
      : 'Duration unavailable'
    const playbackDescription = item.queuePlaybackMode === 'full' ? 'Full video' : 'Saved start/zones'
    row.textContent = `${isPlaying ? '▶ ' : ''}${index + 1}. ${item.title || item.url} · ${playbackDescription} · ${duration}`
    row.title = 'Left-click to move up; right-click to move down'
    row.setAttribute('aria-label', `${item.title || item.url}, ${playbackDescription}, position ${index + 1} of ${queueItems.length}${isPlaying ? ', currently playing' : ''}, ${duration}`)
    if(isPlaying) row.setAttribute('aria-current', 'true')
    row.addEventListener('click', ()=>{
      musicQueueIds = moveMusicQueueItem(musicQueueIds, item.id, -1)
      saveMusicQueue()
      renderMusicQueuePreview()
    })
    row.addEventListener('contextmenu', (event)=>{
      event.preventDefault()
      musicQueueIds = moveMusicQueueItem(musicQueueIds, item.id, 1)
      saveMusicQueue()
      renderMusicQueuePreview()
    })
    const removeButton = document.createElement('button')
    removeButton.type = 'button'
    removeButton.className = 'music-queue-remove'
    removeButton.textContent = '×'
    removeButton.title = `Remove ${item.title || item.url} from queue`
    removeButton.setAttribute('aria-label', removeButton.title)
    removeButton.disabled = musicQueuePlaybackIndex >= 0
    removeButton.addEventListener('click', (event)=>{
      event.stopPropagation()
      musicQueueIds = removeMusicQueueItem(musicQueueIds, item.id)
      if(musicQueueCurrentItemId === item.id) musicQueueCurrentItemId = null
      saveMusicQueue()
      musicPlayerTitleEl.textContent = `Music queue (${getMusicQueueItems().length})`
      renderMusicQueuePreview()
    })
    itemRow.append(row, removeButton)
    musicQueueItemsEl.appendChild(itemRow)
  })
  const hasPlayableItems = queueItems.some((item)=>getMusicVideoId(item))
  musicQueuePlayBtn.disabled = !hasPlayableItems || musicQueuePlayerPreparing
  musicQueueStartFirstBtn.disabled = !hasPlayableItems || musicQueuePlayerPreparing
  if(musicQueuePlaybackIndex < 0){
    musicQueueStatusEl.textContent = queueItems.length
      ? 'Click a video to move it up; right-click to move it down.'
      : 'Your queue is empty. Turn on queue mode and click music videos to add them.'
  }
}

function toggleMusicQueueMode(){
  if(musicQueueMode){
    musicQueueMode = false
    render()
    openMusicQueuePreview()
    return
  }
  musicQueueMode = true
  render()
}

function openMusicQueuePreview(){
  if(!musicPlayerOverlayEl || !musicQueuePreviewEl) return
  musicQueueMode = false
  clearMusicZonePlayback()
  musicQueuePlaybackItems = []
  musicQueuePlaybackIndex = -1
  musicQueueAwaitingStartIndex = false
  musicQueueUsingIframeFallback = false
  musicQueuePlayerPreparing = false
  musicPlayerItemId = null
  musicQueuePlayBtn.textContent = 'Continue from current'
  musicPlayerTitleEl.textContent = `Music queue (${getMusicQueueItems().length})`
  musicPlayerTimeInputEl.value = ''
  if(musicYouTubePlayerReady && musicYouTubePlayer) musicYouTubePlayer.stopVideo()
  else musicPlayerFrameEl.src = ''
  musicQueuePreviewEl.classList.remove('hidden')
  musicPlayerOverlayEl.classList.add('queue-previewing')
  musicPlayerOverlayEl.classList.remove('hidden')
  musicPlayerOverlayEl.setAttribute('aria-hidden', 'false')
  renderMusicQueuePreview()
  prepareMusicQueuePlayer()
}

function clearMusicZonePlayback(){
  if(musicZonePlaybackTimer){
    clearInterval(musicZonePlaybackTimer)
    musicZonePlaybackTimer = null
  }
  musicZonePlayback = null
}

function loadCurrentMusicZoneSegment(){
  const playback = musicZonePlayback
  if(!playback) return
  const item = playback.items[playback.itemIndex]
  if(!item) return finishMusicZonePlayback()
  const segments = getMusicPlaybackSegments(item)
  const segment = segments[playback.segmentIndex]
  if(!segment) return finishMusicZonePlayback()
  const videoId = getMusicVideoId(item)
  if(!videoId){
    const message = 'A video in this playback sequence has no playable YouTube video ID.'
    if(playback.isQueue) musicQueueStatusEl.textContent = message
    else musicPlayerTitleEl.textContent = message
    return finishMusicZonePlayback()
  }
  playback.transitioning = true
  musicPlayerItemId = item.id
  musicQueueCurrentItemId = item.id
  if(playback.isQueue){
    musicQueuePlaybackIndex = playback.itemIndex
    musicPlayerTitleEl.textContent = `Music queue — ${playback.itemIndex + 1} of ${playback.items.length}: ${item.title || item.url}`
    musicQueueStatusEl.textContent = `Playing ${playback.itemIndex + 1} of ${playback.items.length}${segments.length > 1 ? ` · zone ${playback.segmentIndex + 1} of ${segments.length}` : ''}`
    renderMusicQueuePreview()
  }else{
    musicPlayerTitleEl.textContent = item.title || item.url || 'Music video'
  }
  if(playback.segmentIndex > 0){
    musicYouTubePlayer.seekTo(segment.startSeconds, true)
    musicYouTubePlayer.playVideo()
    playback.transitioning = false
    return
  }
  musicYouTubePlayer.loadVideoById({
    videoId,
    startSeconds:segment.startSeconds
  })
}

async function startMusicZonePlayback(queueItems, startIndex=0, isQueue=false){
  clearMusicZonePlayback()
  const itemsToPlay = queueItems.slice()
  const startAt = Math.max(0, Math.min(itemsToPlay.length - 1, Math.floor(Number(startIndex) || 0)))
  musicZonePlayback = {
    items:itemsToPlay,
    itemIndex:startAt,
    segmentIndex:0,
    isQueue,
    transitioning:false
  }
  if(isQueue){
    musicQueuePlaybackItems = itemsToPlay
    musicQueuePlaybackIndex = startAt
    musicQueueAwaitingStartIndex = false
    musicQueueUsingIframeFallback = false
    musicQueueCurrentItemId = itemsToPlay[startAt] && itemsToPlay[startAt].id
  }
  try{
    await ensureMusicYouTubePlayer(getMusicVideoId(itemsToPlay[startAt]))
    if(!musicZonePlayback || musicZonePlayback.items !== itemsToPlay) return
    loadCurrentMusicZoneSegment()
  }catch(error){
    if(musicZonePlayback && musicZonePlayback.items === itemsToPlay) clearMusicZonePlayback()
    const reason = error && error.message ? ` (${error.message})` : ''
    if(isQueue){
      musicQueuePlaybackItems = []
      musicQueuePlaybackIndex = -1
      musicQueueStatusEl.textContent = `Could not load the YouTube player for saved playback zones.${reason}`
    }else{
      musicPlayerTitleEl.textContent = `Could not load the YouTube player for saved playback zones.${reason}`
    }
    console.error('Could not start saved music zones:', error)
  }
}

function advanceMusicZonePlayback(){
  const playback = musicZonePlayback
  if(!playback || playback.transitioning) return
  playback.transitioning = true
  const segments = getMusicPlaybackSegments(playback.items[playback.itemIndex])
  if(playback.segmentIndex + 1 < segments.length){
    playback.segmentIndex += 1
    loadCurrentMusicZoneSegment()
    return
  }
  if(playback.isQueue && playback.itemIndex + 1 < playback.items.length){
    playback.itemIndex += 1
    playback.segmentIndex = 0
    loadCurrentMusicZoneSegment()
    return
  }
  finishMusicZonePlayback()
}

function finishMusicZonePlayback(){
  const wasQueue = !!(musicZonePlayback && musicZonePlayback.isQueue)
  clearMusicZonePlayback()
  if(!wasQueue) return
  musicQueuePlaybackIndex = -1
  musicQueuePlaybackItems = []
  musicQueueAwaitingStartIndex = false
  musicQueueUsingIframeFallback = false
  musicQueuePlayBtn.textContent = 'Continue from current'
  renderMusicQueuePreview()
  musicQueueStatusEl.textContent = 'Queue finished.'
}

function handleMusicZonePlaybackStateChange(event){
  if(!musicZonePlayback) return
  if(event.data === window.YT.PlayerState.ENDED){
    if(musicZonePlayback.transitioning) return
    advanceMusicZonePlayback()
    return
  }
  if(event.data === window.YT.PlayerState.PLAYING){
    musicZonePlayback.transitioning = false
    if(musicZonePlaybackTimer) clearInterval(musicZonePlaybackTimer)
    musicZonePlaybackTimer = setInterval(()=>{
      if(!musicZonePlayback || musicZonePlayback.transitioning) return
      const segment = getMusicPlaybackSegments(musicZonePlayback.items[musicZonePlayback.itemIndex])[musicZonePlayback.segmentIndex]
      if(!segment || segment.endSeconds === null) return
      const currentTime = Number(musicYouTubePlayer.getCurrentTime())
      if(Number.isFinite(currentTime) && currentTime >= segment.endSeconds - 0.1) advanceMusicZonePlayback()
    }, 250)
    return
  }
  if(musicZonePlaybackTimer){
    clearInterval(musicZonePlaybackTimer)
    musicZonePlaybackTimer = null
  }
}

function startMusicQueue(startIndex=0){
  musicQueuePlaybackItems = getMusicQueueItems()
  if(!musicQueuePlaybackItems.length){
    musicQueueStatusEl.textContent = 'This queue has no playable YouTube videos.'
    return
  }
  const invalidIndex = musicQueuePlaybackItems.findIndex((item)=>!getMusicVideoId(item))
  if(invalidIndex >= 0){
    musicQueueStatusEl.textContent = `Queue item ${invalidIndex + 1} has no playable YouTube video ID. Fix or remove it before starting the queue.`
    return
  }
  const startAt = Math.max(0, Math.min(musicQueuePlaybackItems.length - 1, Math.floor(Number(startIndex) || 0)))
  if(musicQueuePlaybackItems.some((item)=>item.queuePlaybackMode !== 'full' && getMusicZones(item).length)){
    startMusicZonePlayback(musicQueuePlaybackItems, startAt, true)
    return
  }
  musicQueueUsingIframeFallback = !musicYouTubePlayerReady || !musicYouTubePlayer
  musicQueuePlaybackIndex = startAt
  const currentItem = musicQueuePlaybackItems[startAt]
  musicQueueCurrentItemId = currentItem.id
  musicPlayerItemId = currentItem.id
  renderMusicQueuePreview()
  if(musicQueueUsingIframeFallback){
    musicQueueAwaitingStartIndex = false
    musicPlayerTitleEl.textContent = `Music queue (${musicQueuePlaybackItems.length} videos)`
    musicQueueStatusEl.textContent = 'Playing queue; YouTube advances automatically, but the current item cannot be tracked here.'
    musicPlayerFrameEl.src = getMusicQueueEmbedUrl(musicQueuePlaybackItems, startAt)
  }else{
    musicQueueAwaitingStartIndex = true
    musicPlayerTitleEl.textContent = `Music queue — ${startAt + 1} of ${musicQueuePlaybackItems.length}: ${currentItem.title || currentItem.url}`
    musicQueueStatusEl.textContent = `Playing ${startAt + 1} of ${musicQueuePlaybackItems.length}`
    musicYouTubePlayer.setShuffle(false)
    musicYouTubePlayer.loadPlaylist(
      musicQueuePlaybackItems.map((item)=>getMusicVideoId(item)),
      startAt,
      currentItem.queuePlaybackMode === 'full' ? 0 : Math.max(0, Number(currentItem.startSeconds) || 0)
    )
  }
}

function continueMusicQueue(){
  if(musicQueuePlaybackIndex >= 0){
    if(!musicQueueUsingIframeFallback && musicYouTubePlayerReady && musicYouTubePlayer){
      musicYouTubePlayer.playVideo()
    }else if(musicQueueUsingIframeFallback){
      musicQueueStatusEl.textContent = 'The queue is already playing in YouTube.'
    }
    return
  }
  const queueItems = getMusicQueueItems()
  const currentIndex = queueItems.findIndex((item)=>item.id === musicQueueCurrentItemId)
  startMusicQueue(currentIndex >= 0 ? currentIndex : 0)
}

function finishMusicQueuePlayback(){
  musicQueuePlaybackIndex = -1
  musicQueuePlaybackItems = []
  musicQueueAwaitingStartIndex = false
  musicQueueUsingIframeFallback = false
  musicQueuePlayBtn.textContent = 'Continue from current'
  renderMusicQueuePreview()
  musicQueueStatusEl.textContent = 'Queue finished.'
}

function handleMusicQueuePlayerStateChange(event){
  if(typeof musicZonePlayback !== 'undefined' && musicZonePlayback){
    handleMusicZonePlaybackStateChange(event)
    return
  }
  if(musicQueuePlaybackIndex < 0 || musicQueueUsingIframeFallback) return
  if(event.data === window.YT.PlayerState.ENDED){
    const index = musicYouTubePlayer.getPlaylistIndex()
    if(index >= musicQueuePlaybackItems.length - 1) finishMusicQueuePlayback()
    return
  }
  if(event.data !== window.YT.PlayerState.PLAYING) return
  const index = musicYouTubePlayer.getPlaylistIndex()
  if(index < 0 || index >= musicQueuePlaybackItems.length) return
  if(musicQueueAwaitingStartIndex){
    musicQueueAwaitingStartIndex = false
    if(index !== musicQueuePlaybackIndex){
      musicYouTubePlayer.playVideoAt(musicQueuePlaybackIndex)
      const startSeconds = Math.max(0, Number(musicQueuePlaybackItems[musicQueuePlaybackIndex].startSeconds) || 0)
      if(startSeconds > 0) musicYouTubePlayer.seekTo(startSeconds, true)
      return
    }
  }
  if(index === musicQueuePlaybackIndex) return
  musicQueuePlaybackIndex = index
  const item = musicQueuePlaybackItems[index]
  musicQueueCurrentItemId = item.id
  musicPlayerItemId = item.id
  musicPlayerTitleEl.textContent = `Music queue — ${index + 1} of ${musicQueuePlaybackItems.length}: ${item.title || item.url}`
  musicQueueStatusEl.textContent = `Playing ${index + 1} of ${musicQueuePlaybackItems.length}`
  renderMusicQueuePreview()
  const startSeconds = item.queuePlaybackMode === 'full' ? 0 : Math.max(0, Number(item.startSeconds) || 0)
  if(startSeconds > 0) musicYouTubePlayer.seekTo(startSeconds, true)
}

function handleMusicQueuePlayerError(event){
  if(typeof musicZonePlayback !== 'undefined' && musicZonePlayback){
    const playback = musicZonePlayback
    const failedItem = playback.items[playback.itemIndex]
    const errorCode = Number(event && event.data)
    clearMusicZonePlayback()
    if(playback.isQueue){
      musicQueuePlaybackIndex = -1
      musicQueuePlaybackItems = []
      musicQueueStatusEl.textContent = `YouTube could not play ${failedItem.title || failedItem.url} (error ${errorCode}). Queue stopped.`
    }else{
      musicPlayerTitleEl.textContent = `YouTube could not play this video (error ${errorCode}).`
    }
    console.error('YouTube could not play a saved music zone:', {
      itemId:failedItem.id,
      title:failedItem.title || failedItem.url,
      errorCode
    })
    return
  }
  if(musicQueuePlaybackIndex < 0) return
  const currentIndex = musicYouTubePlayer.getPlaylistIndex()
  const failedIndex = musicQueueAwaitingStartIndex
    ? musicQueuePlaybackIndex
    : (currentIndex >= 0 && currentIndex < musicQueuePlaybackItems.length
    ? currentIndex
    : musicQueuePlaybackIndex)
  const failedItem = musicQueuePlaybackItems[failedIndex]
  const errorCode = Number(event && event.data)
  musicQueueCurrentItemId = failedItem.id
  musicQueuePlaybackIndex = -1
  musicQueuePlaybackItems = []
  musicQueueAwaitingStartIndex = false
  musicQueueUsingIframeFallback = false
  musicQueuePlayBtn.textContent = 'Continue from current'
  renderMusicQueuePreview()
  musicQueueStatusEl.textContent = `YouTube could not play queue item ${failedIndex + 1} (${failedItem.title || failedItem.url}; error ${errorCode}). Queue stopped to preserve order.`
  console.error('YouTube could not play a queued music item:', {
    itemId:failedItem.id,
    title:failedItem.title || failedItem.url,
    errorCode
  })
}

function openMusicPlayer(item, useSavedStart=false){
  if(!musicPlayerOverlayEl || !item) return
  clearMusicZonePlayback()
  musicQueueCurrentItemId = item.id
  musicQueuePlaybackItems = []
  musicQueuePlaybackIndex = -1
  musicQueueUsingIframeFallback = false
  musicQueuePreviewEl.classList.add('hidden')
  musicPlayerOverlayEl.classList.remove('queue-previewing')
  const savedZones = useSavedStart ? getMusicZones(item) : []
  const startSeconds = useSavedStart && !savedZones.length ? Number(item.startSeconds) || 0 : 0
  const embedUrl = getMusicEmbedUrl(item, startSeconds)
  if(!embedUrl){
    alert('This item does not have a playable YouTube video.')
    return
  }
  musicPlayerItemId = item.id
  musicPlayerTitleEl.textContent = item.title || item.url || 'Music video'
  musicPlayerTimeInputEl.value = item.startSeconds ? formatMusicStartTime(item.startSeconds) : ''
  if(musicYouTubePlayerReady && musicYouTubePlayer){
    if(savedZones.length){
      startMusicZonePlayback([item], 0, false)
    }else{
      musicYouTubePlayer.loadVideoById({
        videoId:getMusicVideoId(item),
        startSeconds
      })
    }
  }else{
    if(savedZones.length){
      startMusicZonePlayback([item], 0, false)
    }else{
      musicPlayerFrameEl.src = embedUrl
    }
  }
  syncMusicPlayerFavoriteButton(item)
  musicPlayerOverlayEl.classList.remove('hidden')
  musicPlayerOverlayEl.setAttribute('aria-hidden', 'false')
}

function closeMusicPlayer(){
  if(!musicPlayerOverlayEl) return
  musicQueuePreparationVersion += 1
  musicQueuePlayerPreparing = false
  clearMusicZonePlayback()
  musicPlayerItemId = null
  musicQueuePlaybackItems = []
  musicQueuePlaybackIndex = -1
  musicQueueAwaitingStartIndex = false
  musicQueueMode = false
  musicQueueUsingIframeFallback = false
  musicQueuePlayBtn.textContent = 'Continue from current'
  musicPlayerOverlayEl.classList.remove('queue-previewing')
  musicQueuePreviewEl.classList.add('hidden')
  if(musicYouTubePlayerReady && musicYouTubePlayer){
    musicYouTubePlayer.stopVideo()
  }else{
    musicPlayerFrameEl.src = ''
  }
  musicPlayerOverlayEl.classList.add('hidden')
  musicPlayerOverlayEl.setAttribute('aria-hidden', 'true')
}

function syncMusicPlayerFavoriteButton(item){
  if(!musicPlayerFavoriteBtn || !item) return
  const favorite = item.favorite === true
  musicPlayerFavoriteBtn.textContent = favorite ? '★ Favorited' : '☆ Favorite'
  musicPlayerFavoriteBtn.classList.toggle('selected', favorite)
  musicPlayerFavoriteBtn.setAttribute('aria-pressed', String(favorite))
}

function toggleMusicPlayerFavorite(){
  const item = items.find((entry)=>entry.id===musicPlayerItemId)
  if(!item) return
  item.favorite = item.favorite !== true
  delete item.musicFavoriteGroup
  save()
  syncMusicPlayerFavoriteButton(item)
  render()
}

function startMusicPlayerAtEnteredTime(){
  const item = items.find((entry)=>entry.id===musicPlayerItemId)
  if(!item) return
  const startSeconds = parseMusicStartTime(musicPlayerTimeInputEl.value)
  if(startSeconds === null){
    musicPlayerTimeInputEl.setCustomValidity('Use seconds, mm:ss, or hh:mm:ss.')
    musicPlayerTimeInputEl.reportValidity()
    return
  }
  musicPlayerTimeInputEl.setCustomValidity('')
  item.startSeconds = startSeconds
  save()
  render()
}

function loadHeaderLinks(){
  try{
    const parsed = JSON.parse(localStorage.getItem(HEADER_LINKS_KEY)||'[]')
    if(!Array.isArray(parsed)) return []
    return parsed.map(normalizeHeaderLink).filter(Boolean)
  }catch(e){return[]}
}
function saveHeaderLinks(){ localStorage.setItem(HEADER_LINKS_KEY, JSON.stringify(headerLinks)) }
function addHeaderLink({title,url}){
  const link = normalizeHeaderLink({id:uid(), title, url, created: new Date().toISOString(), isRandom:false})
  if(!link) return
  headerLinks.push(link)
  saveHeaderLinks()
  renderLeftNav()
}
function editHeaderLink(id){
  const link = headerLinks.find(l=>l.id===id)
  if(!link) return
  const newTitle = prompt('Edit text label', link.title)
  if(!newTitle) return
  const newUrlInput = prompt('Edit URL', link.url)
  if(!newUrlInput) return
  const newUrl = normalizeUrl(newUrlInput)
  try{ new URL(newUrl) }catch(e){ alert('Please enter a valid URL'); return }

  const oldPlaylistUrl = normalizePlaylistUrl(link.url)
  const nextPlaylistUrl = normalizePlaylistUrl(newUrl)

  link.title = newTitle.trim() || link.title
  link.url = newUrl

  if(link.isRandom){
    if(!nextPlaylistUrl){
      link.isRandom = false
      link.shuffledItems = []
      link.currentIndex = 0
      link.needsShuffle = true
      alert('Random mode was turned off because the new URL is not a YouTube playlist.')
    }else{
      link.url = nextPlaylistUrl
      if(nextPlaylistUrl !== oldPlaylistUrl){
        link.shuffledItems = []
        link.currentIndex = 0
        link.needsShuffle = true
      }
    }
  }

  saveHeaderLinks()
  renderLeftNav()
}
function updateHeaderLink(id, nextTitle, nextUrlInput){
  const link = headerLinks.find((item)=>item.id===id)
  if(!link) return false

  const trimmedTitle = (nextTitle || '').trim()
  if(!trimmedTitle){
    alert('Please enter a title.')
    return false
  }

  const newUrl = normalizeUrl(nextUrlInput)
  try{ new URL(newUrl) }catch(e){ alert('Please enter a valid URL'); return false }

  const oldPlaylistUrl = normalizePlaylistUrl(link.url)
  const nextPlaylistUrl = normalizePlaylistUrl(newUrl)

  link.title = trimmedTitle
  link.url = newUrl

  if(link.isRandom){
    if(!nextPlaylistUrl){
      link.isRandom = false
      link.shuffledItems = []
      link.currentIndex = 0
      link.needsShuffle = true
      alert('Random mode was turned off because the new URL is not a YouTube playlist.')
    }else{
      link.url = nextPlaylistUrl
      if(nextPlaylistUrl !== oldPlaylistUrl){
        link.shuffledItems = []
        link.currentIndex = 0
        link.needsShuffle = true
      }
    }
  }

  saveHeaderLinks()
  renderLeftNav()
  return true
}
function renderHeaderLinks(){
  if(!topbarRolesEl || !topbarLinksEl) return
  ensureTopbarState()
  topbarRolesEl.innerHTML = ''
  topbarLinksEl.innerHTML = ''
  const visibleRows = [topbarRows[0], topbarRows[secondaryTopbarRowIndex]]
  visibleRows.forEach((row, rowIndex)=>{
    if(!row) return
    const rowWrap = document.createElement('div')
    rowWrap.className = `topbar-row-wrap${rowIndex===0 ? ' main' : ' secondary'}`
    rowWrap.title = row.name
    const linkTrack = document.createElement('div')
    linkTrack.className = 'topbar-link-track'
    if(rowIndex===1){
      const rowArrow = document.createElement('button')
      rowArrow.type = 'button'
      rowArrow.className = 'topbar-row-arrow'
      rowArrow.textContent = secondaryTopbarRowIndex===1 ? '›' : '‹'
      rowArrow.title = 'Switch between the two lower favorites rows'
      rowArrow.setAttribute('aria-label', 'Switch between the two lower favorites rows')
      rowArrow.addEventListener('click', (event)=>{
        event.stopPropagation()
        advanceTopbarSecondaryRow()
      })
      linkTrack.appendChild(rowArrow)
    }
    row.links.forEach(link=>{
      const iconBtn = document.createElement('button')
      iconBtn.type = 'button'
      iconBtn.className = `topbar-link-icon${topbarSelectedLinkId===link.id ? ' selected' : ''}`
      iconBtn.title = `${link.title} - ${link.url}`
      iconBtn.setAttribute('aria-label', link.title)
      iconBtn.dataset.linkId = link.id
      iconBtn.dataset.rowId = row.id
      const img = document.createElement('img')
      img.className = 'topbar-link-favicon'
      const faviconCandidates = makeFaviconCandidates(link.url, link.iconUrl || '')
      let faviconIndex = 0
      img.src = faviconCandidates[faviconIndex] || ''
      img.alt = ''
      const fallback = document.createElement('span')
      fallback.className = 'topbar-link-fallback'
      fallback.textContent = fallbackGlyph(link.title, link.url)
      img.addEventListener('error', ()=>{
        faviconIndex += 1
        if(faviconIndex < faviconCandidates.length){ img.src = faviconCandidates[faviconIndex]; return }
        img.style.display = 'none'; fallback.style.display = 'inline-flex'
      })
      img.addEventListener('load', ()=>{ img.style.display = 'block'; fallback.style.display = 'none' })
      iconBtn.addEventListener('click', ()=>{
        if(topbarHoldState.suppressClickLinkId===link.id && Date.now()<=topbarHoldState.suppressClickUntil){
          topbarHoldState.suppressClickLinkId = ''
          topbarHoldState.suppressClickUntil = 0
          return
        }
        topbarManageOpen = false
        activeTopbarRowId = row.id
        topbarSelectedLinkId = link.id
        saveTopbarActiveRowId()
        renderHeaderLinks()
        window.open(link.url, '_blank', 'noopener,noreferrer')
      })
      iconBtn.append(img, fallback)
      linkTrack.appendChild(iconBtn)
    })
    const addLinkBtn = document.createElement('button')
    addLinkBtn.type = 'button'; addLinkBtn.className = 'topbar-link-icon add'; addLinkBtn.textContent = '+'
    addLinkBtn.title = `Add website link to ${row.name}`
    addLinkBtn.addEventListener('click', ()=>{
      activeTopbarRowId = row.id
      saveTopbarActiveRowId()
      addTopbarLink()
    })
    linkTrack.appendChild(addLinkBtn)
    rowWrap.appendChild(linkTrack)
    topbarLinksEl.appendChild(rowWrap)
  })

  if(topbarManageOpen){
    const manage = document.createElement('div')
    manage.className = 'topbar-manage'
    const selectedRow = topbarRows.find(item=>item.links.some(link=>link.id===topbarSelectedLinkId))
    const selected = selectedRow && selectedRow.links.find(link=>link.id===topbarSelectedLinkId)
    if(selected){
      const label = document.createElement('span'); label.className = 'topbar-manage-label'; label.textContent = `Edit ${selected.title}`
      const moveLeft = document.createElement('button'); moveLeft.type = 'button'; moveLeft.textContent = '<'; moveLeft.title = 'Move left'; moveLeft.setAttribute('aria-label', `Move ${selected.title} left`); moveLeft.addEventListener('click', ()=>moveTopbarLink(selected.id, -1))
      const moveRight = document.createElement('button'); moveRight.type = 'button'; moveRight.textContent = '>'; moveRight.title = 'Move right'; moveRight.setAttribute('aria-label', `Move ${selected.title} right`); moveRight.addEventListener('click', ()=>moveTopbarLink(selected.id, 1))
      const selectedRowIndex = topbarRows.indexOf(selectedRow)
      const switchLowerRow = document.createElement('button')
      switchLowerRow.type = 'button'
      switchLowerRow.textContent = 'Switch lower row'
      switchLowerRow.title = 'Move this favorite to the other lower row'
      switchLowerRow.addEventListener('click', ()=>moveTopbarLinkToOtherLowerRow(selected.id))
      const copyLink = document.createElement('button')
      copyLink.type = 'button'
      copyLink.textContent = topbarLinkCopy && topbarLinkCopy.url===selected.url && topbarLinkCopy.iconUrl===selected.iconUrl
        ? 'Link info set'
        : 'Copy link info/set'
      copyLink.title = 'Use this link URL and icon when creating a new favorite'
      copyLink.addEventListener('click', ()=>{
        topbarLinkCopy = {title: selected.title, url: selected.url, iconUrl: selected.iconUrl || ''}
        saveTopbarLinkCopy()
        renderHeaderLinks()
      })
      const rename = document.createElement('button'); rename.type = 'button'; rename.textContent = 'Rename'; rename.addEventListener('click', ()=>renameTopbarLink(selected.id))
      const iconInput = document.createElement('input'); iconInput.type = 'url'; iconInput.value = selected.iconUrl || ''; iconInput.placeholder = 'Icon URL or domain'; iconInput.title = 'Custom icon URL or domain'; iconInput.setAttribute('aria-label', `Custom icon URL or domain for ${selected.title}`)
      const iconSave = document.createElement('button'); iconSave.type = 'button'; iconSave.textContent = 'Save icon'; iconSave.addEventListener('click', ()=>{
        const iconUrl = normalizeIconChoice(iconInput.value.trim())
        if(iconInput.value.trim() && !iconUrl){ alert('Please enter a valid image URL or website/domain.'); return }
        selected.iconUrl = iconUrl; saveTopbarRows(); renderHeaderLinks()
      })
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'danger'; remove.textContent = 'Delete'; remove.addEventListener('click', ()=>deleteTopbarLink(selected.id))
      const close = document.createElement('button'); close.type = 'button'; close.className = 'topbar-manage-close'; close.textContent = 'Close'; close.addEventListener('click', ()=>{ topbarManageOpen = false; renderHeaderLinks() })
      manage.append(label, moveLeft, moveRight)
      if(selectedRowIndex===1 || selectedRowIndex===2) manage.appendChild(switchLowerRow)
      manage.append(copyLink, rename, iconInput, iconSave, remove, close)
    }else{
      const close = document.createElement('button'); close.type = 'button'; close.className = 'topbar-manage-close'; close.textContent = 'Close'; close.addEventListener('click', ()=>{ topbarManageOpen = false; renderHeaderLinks() })
      manage.appendChild(close)
      manage.append('Select an icon to manage it')
    }
    topbarLinksEl.appendChild(manage)
  }
}

function editItem(id){ const it = items.find(i=>i.id===id); if(!it) return; const newUrl = prompt('Edit URL', it.url); if(!newUrl) return; const newTitle = prompt('Edit title', it.title)||it.title; const vid = extractVideoId(newUrl)||it.videoId; it.url=newUrl; it.title=newTitle; it.videoId=vid; save(); render() }

function renderCreateWorkspace(){
  if(!sections) return
  const page = createPages.find(item=>item.id===currentCreatePageId)
  if(!page){
    const empty = document.createElement('div')
    empty.className = 'create-workspace-empty'
    empty.textContent = createPages.length
      ? 'Select a page from the create sidebar, or use + to make a new page.'
      : 'Use + in the create sidebar to make your first page.'
    sections.appendChild(empty)
    return
  }

  const workspace = document.createElement('section')
  workspace.className = 'create-workspace'
  workspace.dataset.createPageId = page.id
  const heading = document.createElement('div')
  heading.className = 'create-workspace-heading'
  const title = document.createElement('h1')
  title.className = 'page-heading'
  title.textContent = page.title
  const pageId = document.createElement('code')
  pageId.className = 'create-workspace-id'
  pageId.textContent = `Page ID: ${page.id}`
  heading.append(title, pageId)
  workspace.appendChild(heading)

  const tabs = document.createElement('div')
  tabs.className = 'tab-row create-tab-row'
  page.tabs.forEach(tab=>{
    const button = document.createElement('button')
    button.type = 'button'
    button.className = `main-tab create-tab-button${page.activeTabId===tab.id ? ' selected' : ''}`
    button.textContent = tab.title
    button.title = `${tab.title} (${tab.id}). Hold to change tab type.`
    button.dataset.createPageId = page.id
    button.dataset.createTabId = tab.id
    const hold = attachLongPress(button, ()=>chooseCreateTabKind(page, tab))
    button.addEventListener('click', ()=>{
      if(hold.consume()) return
      page.activeTabId = tab.id
      saveCreatePages()
      render()
    })
    tabs.appendChild(button)
  })
  const addTabButton = document.createElement('button')
  addTabButton.type = 'button'
  addTabButton.className = 'main-tab add-tab'
  addTabButton.title = 'Add tab'
  addTabButton.setAttribute('aria-label', 'Add tab')
  addTabButton.textContent = '+'
  addTabButton.addEventListener('click', ()=>chooseCreateTabKind(page, null))
  tabs.appendChild(addTabButton)
  workspace.appendChild(tabs)

  const activeTab = page.tabs.find(tab=>tab.id===page.activeTabId) || page.tabs[0]
  const content = document.createElement('div')
  content.className = 'create-tab-content'
  content.dataset.createPageId = page.id
  content.dataset.createTabId = activeTab.id
  const tabId = document.createElement('code')
  tabId.className = 'create-workspace-id'
  tabId.textContent = `Tab ID: ${activeTab.id}`
  content.appendChild(tabId)
  if(activeTab.kind==='film'){
    renderCreateFilmTab(content, activeTab)
  }else{
    const placeholder = document.createElement('p')
    placeholder.textContent = 'This tab is ready for its own layout and behavior.'
    content.appendChild(placeholder)
  }
  workspace.appendChild(content)
  sections.appendChild(workspace)
}

function formatFilmTimestamp(seconds){
  const wholeSeconds = Math.max(0, Math.floor(Number(seconds) || 0))
  const hours = Math.floor(wholeSeconds / 3600)
  const minutes = Math.floor((wholeSeconds % 3600) / 60)
  const remainder = wholeSeconds % 60
  return hours
    ? `${hours}:${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`
    : `${minutes}:${String(remainder).padStart(2, '0')}`
}
function captureFilmThumbnail(video){
  if(!video.videoWidth || !video.videoHeight) return ''
  try{
    const canvas = document.createElement('canvas')
    const scale = Math.min(1, 240 / video.videoWidth, 135 / video.videoHeight)
    canvas.width = Math.max(1, Math.round(video.videoWidth * scale))
    canvas.height = Math.max(1, Math.round(video.videoHeight * scale))
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', 0.55)
  }catch(error){
    console.info('Could not save a film bookmark thumbnail; the timestamp will still be saved', error)
    return ''
  }
}
function renderCreateFilmBookmarks(list, tab, video){
  list.replaceChildren()
  if(!tab.bookmarks.length){
    const empty = document.createElement('p')
    empty.className = 'film-bookmarks-empty'
    empty.textContent = 'No bookmarks yet. Play the film and use + to save a moment.'
    list.appendChild(empty)
    return
  }
  tab.bookmarks.forEach(bookmark=>{
    const card = document.createElement('div')
    card.className = 'film-bookmark'
    if(bookmark.thumbnail){
      const thumbnail = document.createElement('img')
      thumbnail.className = 'film-bookmark-thumbnail'
      thumbnail.src = bookmark.thumbnail
      thumbnail.alt = `Frame at ${formatFilmTimestamp(bookmark.time)}`
      card.appendChild(thumbnail)
    }else{
      const placeholder = document.createElement('div')
      placeholder.className = 'film-bookmark-thumbnail film-bookmark-placeholder'
      placeholder.textContent = formatFilmTimestamp(bookmark.time)
      card.appendChild(placeholder)
    }
    const actions = document.createElement('div')
    actions.className = 'film-bookmark-actions'
    const jump = document.createElement('button')
    jump.type = 'button'
    jump.className = 'film-bookmark-time'
    jump.textContent = formatFilmTimestamp(bookmark.time)
    jump.title = `Go to ${formatFilmTimestamp(bookmark.time)}`
    jump.addEventListener('click', ()=>{
      video.currentTime = bookmark.time
      video.play().catch(error=>console.info('Film playback did not start automatically', error))
    })
    const remove = document.createElement('button')
    remove.type = 'button'
    remove.className = 'film-bookmark-delete'
    remove.textContent = '×'
    remove.title = 'Delete bookmark'
    remove.setAttribute('aria-label', `Delete bookmark at ${formatFilmTimestamp(bookmark.time)}`)
    remove.addEventListener('click', ()=>{
      const previousBookmarks = tab.bookmarks
      tab.bookmarks = tab.bookmarks.filter(item=>item.id!==bookmark.id)
      try{
        saveCreatePages()
        renderCreateFilmBookmarks(list, tab, video)
      }catch(error){
        tab.bookmarks = previousBookmarks
        console.error('Failed to delete film bookmark from browser storage', error)
        playerStatus.textContent = 'This bookmark could not be deleted from browser storage.'
      }
    })
    actions.append(jump, remove)
    card.appendChild(actions)
    list.appendChild(card)
  })
}
function renderCreateFilmTab(content, tab){
  const form = document.createElement('form')
  form.className = 'film-source-form'
  const titleLabel = document.createElement('label')
  titleLabel.className = 'create-dialog-field'
  const titleCaption = document.createElement('span')
  titleCaption.textContent = 'Film name'
  const titleInput = document.createElement('input')
  titleInput.type = 'text'
  titleInput.maxLength = 120
  titleInput.value = tab.filmTitle || ''
  titleInput.placeholder = 'e.g. The Lord of the Rings'
  titleLabel.append(titleCaption, titleInput)
  const sourceLabel = document.createElement('label')
  sourceLabel.className = 'create-dialog-field'
  const sourceCaption = document.createElement('span')
  sourceCaption.textContent = 'MP4 URL'
  const sourceInput = document.createElement('input')
  sourceInput.type = 'text'
  sourceInput.inputMode = 'url'
  sourceInput.value = tab.filmUrl || ''
  sourceInput.placeholder = 'Paste a public MP4 URL'
  sourceInput.autocomplete = 'url'
  sourceLabel.append(sourceCaption, sourceInput)
  const sourceNotice = document.createElement('p')
  sourceNotice.className = 'film-source-notice'
  sourceNotice.textContent = 'Changing the MP4 URL clears this tab’s bookmarks.'
  sourceNotice.hidden = !tab.bookmarks.length
  sourceInput.addEventListener('input', ()=>{
    sourceNotice.hidden = !tab.bookmarks.length || sourceInput.value.trim()===tab.filmUrl
  })
  const saveButton = document.createElement('button')
  saveButton.type = 'submit'
  saveButton.className = 'film-source-save'
  saveButton.textContent = 'Load film'
  form.append(titleLabel, sourceLabel, sourceNotice, saveButton)

  const video = document.createElement('video')
  video.className = 'film-player'
  video.controls = true
  video.preload = 'metadata'
  video.playsInline = true
  video.crossOrigin = 'anonymous'
  const filmHeading = document.createElement('h2')
  filmHeading.className = 'film-title'
  filmHeading.textContent = tab.filmTitle || tab.title
  const playerStatus = document.createElement('div')
  playerStatus.className = 'film-player-status'
  playerStatus.setAttribute('aria-live', 'polite')
  playerStatus.textContent = tab.filmUrl ? '' : 'Add a public MP4 URL to load a film.'
  video.addEventListener('error', ()=>{
    playerStatus.textContent = 'The film could not be loaded. Check that the URL is public and points to a playable MP4.'
  })
  const bookmarkBar = document.createElement('div')
  bookmarkBar.className = 'film-bookmark-bar'
  const bookmarkHeading = document.createElement('h2')
  bookmarkHeading.textContent = 'Bookmarks'
  const addBookmark = document.createElement('button')
  addBookmark.type = 'button'
  addBookmark.className = 'film-add-bookmark'
  addBookmark.textContent = '+ Bookmark current time'
  addBookmark.disabled = true
  video.addEventListener('loadedmetadata', ()=>{ addBookmark.disabled = false })
  if(tab.filmUrl) video.src = tab.filmUrl
  addBookmark.addEventListener('click', ()=>{
    const time = Number(video.currentTime)
    const bookmark = {id:uid(), time, thumbnail:captureFilmThumbnail(video)}
    tab.bookmarks.push(bookmark)
    try{
      saveCreatePages()
      renderCreateFilmBookmarks(bookmarkList, tab, video)
    }catch(error){
      tab.bookmarks.pop()
      console.error('Failed to save film bookmark in browser storage', error)
      playerStatus.textContent = 'This bookmark could not be saved. Browser storage may be full.'
    }
  })
  bookmarkBar.append(bookmarkHeading, addBookmark)
  const bookmarkList = document.createElement('div')
  bookmarkList.className = 'film-bookmarks'
  renderCreateFilmBookmarks(bookmarkList, tab, video)
  form.addEventListener('submit', event=>{
    event.preventDefault()
    const urlValue = sourceInput.value.trim()
    if(urlValue){
      try{
        const parsed = new URL(urlValue)
        if(parsed.protocol!=='https:' && parsed.protocol!=='http:') throw new Error('Unsupported protocol')
      }catch(error){
        playerStatus.textContent = 'Enter a valid public HTTP or HTTPS MP4 URL.'
        sourceInput.focus()
        return
      }
    }
    tab.filmTitle = titleInput.value.trim()
    if(urlValue!==tab.filmUrl) tab.bookmarks = []
    tab.filmUrl = urlValue
    try{
      saveCreatePages()
      render()
    }catch(error){
      console.error('Failed to save film settings in browser storage', error)
      playerStatus.textContent = 'Film settings could not be saved. Browser storage may be full.'
    }
  })
  content.append(filmHeading, form, video, playerStatus, bookmarkBar, bookmarkList)
}

function renderLeftNav(){
  if(!leftNavEl) return
  leftNavEl.innerHTML = ''
  syncSavedPagesButton()
  if(addPageBtn){
    addPageBtn.hidden = false
    addPageBtn.title = createMode ? 'Create page' : 'Add page'
    addPageBtn.setAttribute('aria-label', addPageBtn.title)
  }
  if(addLinkBtn) addLinkBtn.hidden = createMode
  if(deletePageItemsBtn) deletePageItemsBtn.hidden = createMode
  if(savedPagesBtn) savedPagesBtn.hidden = createMode

  if(createMode){
    const note = document.createElement('div')
    note.className = 'left-nav-note'
    note.textContent = 'Create pages'
    leftNavEl.appendChild(note)
    createPages.forEach(page=>{
      const row = document.createElement('div')
      row.className = 'page-link-row'
      const button = document.createElement('button')
      button.type = 'button'
      button.className = `page-link create-page-link${currentCreatePageId===page.id ? ' selected' : ''}`
      button.textContent = page.title
      button.title = `${page.title} (${page.id})`
      button.dataset.createPageId = page.id
      button.addEventListener('click', ()=>{
        currentCreatePageId = page.id
        document.body.classList.add('mobile-page-open')
        renderLeftNav()
        render()
      })
      row.appendChild(button)
      leftNavEl.appendChild(row)
    })
    return
  }

  const homeRow = document.createElement('div')
  homeRow.className = 'page-link-row'
  const homeButton = document.createElement('button')
  homeButton.type = 'button'
  homeButton.className = `page-link mobile-home-link${currentPageId==='home' ? ' selected' : ''}`
  homeButton.textContent = 'Home'
  homeButton.addEventListener('click', ()=>setCurrentPage('home'))
  homeRow.appendChild(homeButton)
  leftNavEl.appendChild(homeRow)

  if(savedPagesPanelOpen){
    const savedPages = getSavedPages()
    const note = document.createElement('div')
    note.className = 'left-nav-note'
    note.textContent = savedPages.length ? 'Saved pages' : 'No saved pages yet'
    leftNavEl.appendChild(note)

    savedPages.forEach((page)=>{
      const row = document.createElement('div')
      row.className = 'page-link-row'

      const button = document.createElement('button')
      button.type = 'button'
      button.className = `page-link saved-page-link${currentPageId===page.id ? ' selected' : ''}`
      button.textContent = page.title
      button.title = page.title
      button.addEventListener('click', ()=>{ setCurrentPage(page.id) })
      button.addEventListener('contextmenu', (ev)=>{
        ev.preventDefault()
        toggleSavedPage(page.id)
      })

      row.appendChild(button)
      leftNavEl.appendChild(row)
    })

    return
  }

  headerLinks.forEach(link=>{
    const row = document.createElement('div')
    row.className = 'page-link-row'

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'page-link side-link'
    button.textContent = link.title
    button.title = link.url

    const holdPress = attachLongPress(button, ()=>openLinkHoldDialog(link.id))
    button.addEventListener('click', ()=>{
      if(holdPress.consume()) return
      window.open(link.url, '_blank', 'noopener,noreferrer')
    })

    row.appendChild(button)
    leftNavEl.appendChild(row)
  })

  pages.forEach(page=>{
    if(isProtectedPage(page.id)) return
    if(isSavedPage(page.id)) return
    const row = document.createElement('div')
    row.className = 'page-link-row'

    const button = document.createElement('button')
    button.type = 'button'
    button.className = `page-link${currentPageId===page.id ? ' selected' : ''}${page.isRandom ? ' random-page-link' : ''}`
    button.textContent = page.title
    button.title = page.isRandom ? `${page.title} - playlist sequence` : page.title
    const holdPress = isLibraryPage(page.id)
      ? {consume: ()=>false}
      : attachLongPress(button, ()=>openPageHoldDialog(page.id))
    button.addEventListener('click', ()=>{
      if(holdPress.consume()) return
      if(savedPagesAssignMode){
        toggleSavedPage(page.id)
        syncSavedPagesButton()
        renderLeftNav()
        return
      }
      if(page.isRandom){
        triggerRandomPage(page.id)
        return
      }
      if(editMode && selectedItemIds.size){ moveSelectedItemsToPage(page.id); return }
      setCurrentPage(page.id)
    })
    row.appendChild(button)
    leftNavEl.appendChild(row)
  })
}

function createTitleFilterToggle(pageId){
  const info = document.createElement('button')
  info.type = 'button'
  info.className = `main-tab title-filter-toggle${titleFilterOverlayPageId===pageId ? ' selected' : ''}`
  info.title = 'Manage hidden title phrases'
  info.setAttribute('aria-label', 'Manage hidden title phrases')
  info.textContent = 'i'
  info.addEventListener('click', (event)=>{
    event.stopPropagation()
    titleFilterOverlayPageId = titleFilterOverlayPageId===pageId ? null : pageId
    render()
  })
  return info
}

function setMusicTabReorderMode(enabled){
  musicTabReorderMode = enabled
  const row = sections.querySelector('.tab-row')
  if(!row) return
  row.classList.toggle('music-tab-reorder-mode', enabled)

  row.querySelectorAll('.main-tab-wrap').forEach((wrap)=>{
    const info = wrap.querySelector('.music-tab-title-filter-toggle')
    if(enabled && !info){
      const button = createTitleFilterToggle(MUSIC_PAGE_ID)
      button.classList.add('music-tab-title-filter-toggle')
      wrap.appendChild(button)
    }else if(!enabled && info){
      info.remove()
    }
  })

  const hint = row.querySelector('.music-tab-reorder-hint')
  if(enabled && !hint){
    const reorderHint = document.createElement('span')
    reorderHint.className = 'music-tab-reorder-hint'
    reorderHint.textContent = 'Reorder: left-click moves left · right-click moves right · hold a tab to exit'
    row.appendChild(reorderHint)
  }else if(!enabled && hint){
    hint.remove()
  }

  row.querySelectorAll('.main-tab-wrap > .main-tab').forEach((button)=>{
    const label = button.getAttribute('data-music-tab-label')
    if(!label) return
    button.title = enabled
      ? `${label} — left-click to move left; right-click to move right; hold to exit reorder mode`
      : `${label} — hold to enter reorder mode`
  })
}

function renderTabBar(pageId){
  const pid = normalizePageId(pageId)
  const quickJournalPage = isJournalPage(pid) ? getActiveQuickJournalPage() : null
  const tabs = quickJournalPage ? quickJournalPage.tabs : getPageTabs(pid)
  const activeTabId = quickJournalPage ? quickJournalPage.activeTabId : getActiveTabId(pid)
  const row = document.createElement('div')
  const musicReordering = isMusicPage(pid) && musicTabReorderMode
  row.className = `tab-row${isJournalPage(pid) ? ' journal-tab-row' : ''}${musicReordering ? ' music-tab-reorder-mode' : ''}`
  if(isJournalPage(pid)) row.style.justifyContent = 'center'

  tabs.forEach(tab=>{
    const wrap = document.createElement('div')
    wrap.className = 'main-tab-wrap'

    const button = document.createElement('button')
    button.type = 'button'
    button.className = `main-tab${activeTabId===tab.id ? ' selected' : ''}`
    const tabLabel = quickJournalPage ? tab.title : (pid!=='home' && tab.id==='default') ? getPageTitle(pid) : tab.title
    button.textContent = tabLabel
    button.title = tabLabel
    if(isMusicPage(pid)) button.setAttribute('data-music-tab-label', tabLabel)
    const holdPress = attachLongPress(button, ()=>{
      if(quickJournalPage){
        const nextTitle = prompt('Rename journal tab', tab.title)
        if(!nextTitle || !nextTitle.trim()) return
        tab.title = nextTitle.trim()
        saveQuickJournalPages()
        render()
      }else if(isMusicPage(pid)){
        setMusicTabReorderMode(!musicTabReorderMode)
      }else{
        openTabHoldDialog(pid, tab.id)
      }
    })
    button.addEventListener('click', ()=>{
      if(holdPress.consume()) return
      if(quickJournalPage){
        quickJournalPage.activeTabId = tab.id
        saveQuickJournalPages()
        render()
        return
      }
      if(isMusicPage(pid) && musicTabReorderMode){
        moveTabInPage(pid, tab.id, -1)
        return
      }
      setActiveTab(pid, tab.id)
    })
    if(isMusicPage(pid)){
      button.title = musicReordering
        ? `${tabLabel} — left-click to move left; right-click to move right; hold to exit reorder mode`
        : `${tabLabel} — hold to enter reorder mode`
      button.addEventListener('contextmenu', (event)=>{
        if(!musicTabReorderMode) return
        event.preventDefault()
        moveTabInPage(pid, tab.id, 1)
      })
    }

    wrap.appendChild(button)
    if(musicReordering){
      const info = createTitleFilterToggle(pid)
      info.classList.add('music-tab-title-filter-toggle')
      wrap.appendChild(info)
    }
    if(!isJournalPage(pid) && !isMusicPage(pid)){
      const thumbnailBtn = document.createElement('button')
      thumbnailBtn.type = 'button'
      thumbnailBtn.className = `main-tab title-filter-toggle${areTabThumbnailsHidden(pid, tab.id) ? ' selected' : ''}`
      thumbnailBtn.textContent = '🖼'
      thumbnailBtn.title = areTabThumbnailsHidden(pid, tab.id) ? 'Show thumbnails for this tab' : 'Hide thumbnails for this tab'
      thumbnailBtn.setAttribute('aria-label', thumbnailBtn.title)
      thumbnailBtn.addEventListener('click', (event)=>{
        event.stopPropagation()
        toggleTabThumbnailsHidden(pid, tab.id)
      })
      wrap.appendChild(thumbnailBtn)
    }
    row.appendChild(wrap)
  })

  if(isJournalPage(pid) && !quickJournalPage){
    sections.appendChild(row)
    return
  }

  const add = document.createElement('button')
  add.type = 'button'
  add.className = 'main-tab add-tab'
  add.title = 'Add tab'
  add.textContent = '+'
  add.addEventListener('click', ()=>openCreateForm(
    'Add tab',
    [{label:'Tab title', placeholder:'Tab title', required:true}],
    'Add tab',
    quickJournalPage
      ? title=>addQuickJournalTab(quickJournalPage, title)
      : title=>addTabToPage(pid, title)
  ))
  row.appendChild(add)

  if(isJournalPage(pid)){
    sections.appendChild(row)
    return
  }

  if(isMusicPage(pid)){
    const favoriteModeEnabled = isMusicFavoriteModeEnabled(pid, activeTabId)
    const priorityFavoriteModeEnabled = isMusicPriorityFavoriteModeEnabled(pid, activeTabId)
    const favoriteModeToggle = document.createElement('button')
    favoriteModeToggle.type = 'button'
    favoriteModeToggle.className = `main-tab title-filter-toggle${favoriteModeEnabled ? ' selected' : ''}`
    favoriteModeToggle.textContent = '★'
    favoriteModeToggle.title = favoriteModeEnabled
      ? 'Favorite mode ON: right-click a video to move it to the top of regular favorites'
      : 'Favorite mode: right-click a video to favorite it and move it to the top of regular favorites'
    favoriteModeToggle.setAttribute('aria-label', favoriteModeToggle.title)
    favoriteModeToggle.setAttribute('aria-pressed', String(favoriteModeEnabled))
    favoriteModeToggle.addEventListener('click', ()=>toggleMusicFavoriteMode(pid, activeTabId))
    row.appendChild(favoriteModeToggle)

    const priorityFavoriteModeToggle = document.createElement('button')
    priorityFavoriteModeToggle.type = 'button'
    priorityFavoriteModeToggle.className = `main-tab title-filter-toggle music-priority-favorite-toggle${priorityFavoriteModeEnabled ? ' selected' : ''}`
    priorityFavoriteModeToggle.textContent = '✦'
    priorityFavoriteModeToggle.title = priorityFavoriteModeEnabled
      ? 'Priority favorite mode ON: right-click a video to move it after regular favorites'
      : 'Priority favorite mode: right-click a video to move it after regular favorites'
    priorityFavoriteModeToggle.setAttribute('aria-label', priorityFavoriteModeToggle.title)
    priorityFavoriteModeToggle.setAttribute('aria-pressed', String(priorityFavoriteModeEnabled))
    priorityFavoriteModeToggle.addEventListener('click', ()=>toggleMusicPriorityFavoriteMode(pid, activeTabId))
    row.appendChild(priorityFavoriteModeToggle)

    const queueToggle = document.createElement('button')
    queueToggle.type = 'button'
    queueToggle.className = `main-tab title-filter-toggle music-queue-toggle${musicQueueMode ? ' selected' : ''}`
    queueToggle.textContent = '▶'
    queueToggle.title = musicQueueMode
      ? 'Queue mode ON: left-click a video for the full video; right-click for its saved start/zones. Click to preview; right-click to clear and exit.'
      : `Build music queue (${getMusicQueueItems().length} items); right-click to clear`
    queueToggle.setAttribute('aria-label', queueToggle.title)
    queueToggle.setAttribute('aria-pressed', String(musicQueueMode))
    queueToggle.addEventListener('click', toggleMusicQueueMode)
    queueToggle.addEventListener('contextmenu', (event)=>{
      event.preventDefault()
      clearMusicQueue()
    })
    row.appendChild(queueToggle)
  }

  if(musicReordering){
    const hint = document.createElement('span')
    hint.className = 'music-tab-reorder-hint'
    hint.textContent = 'Reorder: left-click moves left · right-click moves right · hold a tab to exit'
    row.appendChild(hint)
  }

  if(pid!=='home' && !isMusicPage(pid)){
    const dividerToggle = document.createElement('button')
    dividerToggle.type = 'button'
    dividerToggle.className = `main-tab title-filter-toggle${dividerInsertMode ? ' selected' : ''}`
    dividerToggle.title = 'Insert divider before selected video'
    dividerToggle.setAttribute('aria-label', 'Insert divider before selected video')
    dividerToggle.textContent = '/'
    dividerToggle.addEventListener('click', ()=>{
      dividerInsertMode = !dividerInsertMode
      render()
    })
    row.appendChild(dividerToggle)

    const randomPlaylistToggle = document.createElement('button')
    randomPlaylistToggle.type = 'button'
    randomPlaylistToggle.className = `main-tab title-filter-toggle${getRandomPlaylistSlot(pid, activeTabId) ? ' selected' : ''}`
    randomPlaylistToggle.title = 'Add or edit playlist sequence button'
    randomPlaylistToggle.setAttribute('aria-label', 'Add or edit playlist sequence button')
    randomPlaylistToggle.textContent = '?'
    randomPlaylistToggle.addEventListener('click', ()=>{ configureRandomPlaylistSlot(pid) })
    row.appendChild(randomPlaylistToggle)

    row.appendChild(createTitleFilterToggle(pid))
  }

  sections.appendChild(row)

  if(pid==='home' || titleFilterOverlayPageId!==pid) return

  const overlay = document.createElement('div')
  overlay.className = 'title-filter-overlay'

  const backdrop = document.createElement('div')
  backdrop.className = 'title-filter-overlay-backdrop'
  backdrop.addEventListener('click', closeTitleFilterOverlay)
  overlay.appendChild(backdrop)

  const filterTools = document.createElement('div')
  filterTools.className = 'title-filter-tools'

  const inputWrap = document.createElement('div')
  inputWrap.className = 'title-filter-input-wrap'

  const input = document.createElement('input')
  input.type = 'text'
  input.className = 'title-filter-input'
  input.placeholder = 'Hide phrase from titles on this page'

  const addPhraseBtn = document.createElement('button')
  addPhraseBtn.type = 'button'
  addPhraseBtn.className = 'title-filter-add'
  addPhraseBtn.textContent = 'Add'

  const addPhrase = ()=>{
    if(!addPageTitleFilter(pid, input.value)) return
    input.value = ''
    render()
  }

  addPhraseBtn.addEventListener('click', addPhrase)
  input.addEventListener('keydown', (ev)=>{ if(ev.key==='Enter') addPhrase() })

  inputWrap.appendChild(input)
  inputWrap.appendChild(addPhraseBtn)
  filterTools.appendChild(inputWrap)

  const list = document.createElement('div')
  list.className = 'title-filter-list'
  const filters = getPageTitleFilters(pid)

  if(!filters.length){
    const empty = document.createElement('div')
    empty.className = 'title-filter-empty'
    empty.textContent = 'No hidden phrases yet'
    list.appendChild(empty)
  }else{
    filters.forEach((phrase, index)=>{
      const chip = document.createElement('div')
      chip.className = 'title-filter-chip'

      const text = document.createElement('span')
      text.className = 'title-filter-chip-text'
      text.textContent = phrase

      const editBtn = document.createElement('button')
      editBtn.type = 'button'
      editBtn.className = 'title-filter-chip-btn'
      editBtn.textContent = 'Edit'
      editBtn.addEventListener('click', ()=>{
        const next = prompt('Edit hidden phrase', phrase)
        if(!next) return
        if(!editPageTitleFilter(pid, index, next)) return
        render()
      })

      const removeBtn = document.createElement('button')
      removeBtn.type = 'button'
      removeBtn.className = 'title-filter-chip-btn danger'
      removeBtn.textContent = 'Delete'
      removeBtn.addEventListener('click', ()=>{
        if(!removePageTitleFilter(pid, index)) return
        render()
      })

      chip.appendChild(text)
      chip.appendChild(editBtn)
      chip.appendChild(removeBtn)
      list.appendChild(chip)
    })
  }

  filterTools.appendChild(list)
  const closeBtn = document.createElement('button')
  closeBtn.type = 'button'
  closeBtn.className = 'title-filter-close'
  closeBtn.textContent = 'Close'
  closeBtn.addEventListener('click', closeTitleFilterOverlay)
  filterTools.appendChild(closeBtn)

  overlay.appendChild(filterTools)
  sections.appendChild(overlay)
}

function render(){
  sections.innerHTML=''
  const journalMode = isJournalPage(currentPageId) && !createMode
  document.body.classList.toggle('journal-mode', journalMode)
  renderJournalSidebar()
  if(createMode){
    renderCreateWorkspace()
    return
  }
  if(currentPageId !== 'home' && (!isProtectedPage(currentPageId) || isJournalPage(currentPageId) || isMusicPage(currentPageId))) renderTabBar(currentPageId)
  const activeTabId = getActiveTabId(currentPageId)
  if(isJournalPage(currentPageId)){
    const quickJournalPage = getActiveQuickJournalPage()
    if(quickJournalPage) renderQuickJournalPage(quickJournalPage)
    else renderJournal(activeTabId)
    return
  }
  if(isFinancesPage(currentPageId)){
    renderJournal('finances')
    return
  }
  if(isAudioPage(currentPageId)){
    renderAudioPage()
    return
  }
  if(isCarbsPage(currentPageId)){
    renderCarbsPage()
    return
  }
  const list = items.filter(i=>normalizePageId(i.pageId)===currentPageId && normalizeTabId(i.tabId)===activeTabId)
  const groups = {recent:[], old:[]}
  const now = new Date();

  if(currentPageId !== 'home'){
    if(isLibraryPage(currentPageId)){
      const heading = document.createElement('h2')
      heading.className = 'page-heading'
      heading.textContent = LIBRARY_PAGE_TITLE
      sections.appendChild(heading)
    }else if(isMusicPage(currentPageId)){
      const heading = document.createElement('h2')
      heading.className = 'page-heading'
      heading.textContent = MUSIC_PAGE_TITLE
      sections.appendChild(heading)
    }else if(isGymPage(currentPageId)){
      const heading = document.createElement('h2')
      heading.className = 'page-heading'
      heading.textContent = GYM_PAGE_TITLE
      sections.appendChild(heading)
      const channelButton = document.createElement('button')
      channelButton.type = 'button'
      channelButton.className = 'gym-channel-config-btn'
      channelButton.textContent = 'Channels'
      channelButton.title = 'Configure channels that route videos to Gym'
      channelButton.addEventListener('click', configureGymChannels)
      sections.appendChild(channelButton)
      const deleteButton = document.createElement('button')
      deleteButton.type = 'button'
      deleteButton.className = `gym-delete-toggle${gymDeleteMode ? ' selected' : ''}`
      deleteButton.textContent = '×'
      deleteButton.title = gymDeleteMode ? 'Delete mode ON: click Gym videos to delete' : 'Toggle Gym delete mode'
      deleteButton.setAttribute('aria-label', deleteButton.title)
      deleteButton.addEventListener('click', toggleGymDeleteMode)
      sections.appendChild(deleteButton)
    }
    renderRandomPlaylistButton(currentPageId, activeTabId)
    const sortOrder = getTabChronoSortOrder(currentPageId, activeTabId)
    maybeEnrichChronologicalMetadataForTab(currentPageId, activeTabId)
    if(isGymPage(currentPageId)){
      const mainList = list.filter((item)=>!item.gymOld)
      const oldList = list.filter((item)=>item.gymOld)
      const queueTime = (item)=>{
        const parsed = Date.parse((item && item.created) || '')
        return Number.isNaN(parsed) ? 0 : parsed
      }
      const sortedMainList = buildChronologicalListWithDividers(mainList, 'desc', queueTime)
      const sortedOldList = buildChronologicalListWithDividers(oldList, 'desc', queueTime)
      if(sortedMainList.length) renderSection('', sortedMainList)
      if(sortedOldList.length) renderSection('Old', sortedOldList, false, gymOldHidden)
      if(!sortedMainList.length && !sortedOldList.length){
        const empty = document.createElement('p')
        empty.style.padding = '12px'
        empty.style.color = '#9fb0d6'
        empty.textContent = 'No items'
        sections.appendChild(empty)
      }
    }else if(list.length){
      const sortedList = isMusicPage(currentPageId)
        ? sortMusicItemsByFavoriteGroup(list)
        : buildChronologicalListWithDividers(list, sortOrder, itemChronologyMs)
      renderSection('', sortedList)
    }else{
      const empty = document.createElement('p')
      empty.style.padding = '12px'
      empty.style.color = '#9fb0d6'
      empty.textContent = 'No items'
      sections.appendChild(empty)
    }
    return
  }

  list.forEach(it=>{
    const d = new Date(it.created)
    const diff = Math.floor((now - d)/(1000*60*60*24))
    if(diff<=2) groups.recent.push(it)
    else groups.old.push(it)
  })

  if(groups.recent.length) renderSection('', groups.recent, true)
  if(groups.old.length) renderSection('Old', groups.old, false, homeOldHidden)
  if(!groups.recent.length && !groups.old.length){
    const empty = document.createElement('p')
    empty.style.padding = '12px'
    empty.style.color = '#9fb0d6'
    empty.textContent = 'No items'
    sections.appendChild(empty)
  }
}

function renderSavedLinks(){
  if(!savedLinksEl) return
  ensureSavedShelvesIntegrity()

  if(!savedLinks.length && !savedShelves.length){
    savedLinksEl.innerHTML = ''
    return
  }

  const activeShelf = savedShelves.find((shelf)=>shelf.id===activeShelfAssignId) || null
  const visibleSavedLinks = sortSavedLinks(savedLinks.filter((link)=>!isSavedLinkShelved(link.id)))

  const list = document.createElement('ul')
  list.className = 'saved-links-list'

  visibleSavedLinks.forEach((link)=>{
    const li = document.createElement('li')
    const a = document.createElement('a')
    const isInActiveShelf = !!(activeShelf && activeShelf.itemIds.includes(link.id))
    a.href = link.url
    a.dataset.linkId = link.id
    a.textContent = link.title || link.url
    a.title = link.title || link.url
    if(!isYouTubeUrl(link.url)) a.classList.add('saved-link-website')
    else if(isLongSavedVideo(link)) a.classList.add('saved-link-long')
    if(isInActiveShelf) a.classList.add('saved-link-shelf-active')
    a.addEventListener('click', (ev)=>{
      ev.preventDefault()
      if(activeShelf){
        toggleSavedLinkInShelf(activeShelf.id, link.id)
        return
      }
      window.open(link.url, '_blank', 'noopener,noreferrer')
      removeSavedLink(link.id)
    })
    a.addEventListener('contextmenu', (ev)=>{
      ev.preventDefault()
      removeSavedLink(link.id)
    })
    li.appendChild(a)
    list.appendChild(li)
  })

  const shelvesWrap = document.createElement('div')
  shelvesWrap.className = 'saved-shelves'

  savedShelves.forEach((shelf)=>{
    const shelfEl = document.createElement('div')
    shelfEl.className = 'saved-shelf'

    const shelfBtn = document.createElement('button')
    shelfBtn.type = 'button'
    shelfBtn.className = `saved-shelf-btn${activeShelfAssignId===shelf.id ? ' is-assigning' : ''}`
    shelfBtn.textContent = `${shelf.collapsed ? '▸' : '▾'} ${shelf.title}`
    shelfBtn.title = 'Left click to show/hide items. Right click to toggle add mode.'
    shelfBtn.addEventListener('click', ()=>{ toggleSavedShelfCollapsed(shelf.id) })
    shelfBtn.addEventListener('contextmenu', (ev)=>{
      ev.preventDefault()
      toggleSavedShelfAssignMode(shelf.id)
    })
    shelfEl.appendChild(shelfBtn)

    if(!shelf.collapsed){
      const shelfList = document.createElement('ul')
      shelfList.className = 'saved-shelf-list'
      const links = shelf.itemIds
        .map((itemId)=>savedLinks.find((link)=>link.id===itemId))
        .filter(Boolean)

      links.forEach((link)=>{
        const li = document.createElement('li')
        const a = document.createElement('a')
        a.href = link.url
        a.textContent = link.title || link.url
        a.title = link.title || link.url
        a.addEventListener('click', (ev)=>{
          ev.preventDefault()
          if(activeShelfAssignId===shelf.id){
            toggleSavedLinkInShelf(shelf.id, link.id)
            return
          }
          window.open(link.url, '_blank', 'noopener,noreferrer')
          removeSavedLink(link.id)
        })
        a.addEventListener('contextmenu', (ev)=>{
          ev.preventDefault()
          removeSavedLink(link.id)
        })
        li.appendChild(a)
        shelfList.appendChild(li)
      })

      shelfEl.appendChild(shelfList)
    }

    shelvesWrap.appendChild(shelfEl)
  })

  savedLinksEl.innerHTML = ''
  savedLinksEl.appendChild(list)
  savedLinksEl.appendChild(shelvesWrap)
}

function renderSection(title, list, showHomeControls = false, hideGrid = false){
  const s = document.createElement('div'); s.className='section'
  if(title || showHomeControls){
    const header = document.createElement('div')
    header.className = 'section-header'
    if(title){
      const h = document.createElement('h2')
      if(title==='Old' && (currentPageId==='home' || isGymPage(currentPageId))){
        const isHidden = currentPageId==='home' ? homeOldHidden : gymOldHidden
        h.textContent = `${isHidden ? '▸' : '▾'} Old`
        h.title = isHidden ? 'Show old videos' : 'Hide old videos'
        h.style.cursor = 'pointer'
        h.addEventListener('click', currentPageId==='home' ? toggleHomeOldHidden : toggleGymOldHidden)
      }else{
        h.textContent = title
      }
      header.appendChild(h)
    }
    if(showHomeControls && currentPageId==='home'){
      const editButton = document.createElement('button')
      editButton.type = 'button'
      editButton.className = 'edit-mode-btn'
      editButton.textContent = editMode ? `Done${selectedItemIds.size ? ` (${selectedItemIds.size})` : ''}` : 'Edit'
      editButton.addEventListener('click', toggleEditMode)
      header.appendChild(editButton)

      const deleteButton = document.createElement('button')
      deleteButton.type = 'button'
      deleteButton.className = `edit-mode-btn delete-mode-btn${deleteMode ? ' selected' : ''}`
      deleteButton.textContent = 'X'
      deleteButton.title = editMode && selectedItemIds.size
        ? `Delete ${selectedItemIds.size} selected item${selectedItemIds.size===1 ? '' : 's'}`
        : 'Delete mode'
      deleteButton.addEventListener('click', handleDeleteButtonClick)
      header.appendChild(deleteButton)
    }
    s.appendChild(header)
  }
  if(hideGrid){
    sections.appendChild(s)
    return
  }
  const g = document.createElement('div'); g.className=`grid${currentPageId!=='home' && !isMusicPage(currentPageId) && areTabThumbnailsHidden(currentPageId, getActiveTabId(currentPageId)) ? ' thumbnails-hidden' : ''}`
  const musicDurationItems = []
  list.forEach((it, index)=>{
    if(isDividerItem(it)){
      const dividerItem = document.createElement('div')
      dividerItem.className = 'queue-divider-item'
      dividerItem.title = 'Divider marker'

      const dividerLine = document.createElement('div')
      dividerLine.className = 'queue-divider-line'
      dividerItem.appendChild(dividerLine)

      g.appendChild(dividerItem)
      return
    }

    const node = template.content.cloneNode(true)
    const el = node.querySelector('.item')
    const img = node.querySelector('.thumb')
    const ttl = node.querySelector('.title')
    if(isLibraryPage(currentPageId)){
      img.style.display = 'none'
      el.classList.add('library-item')
    }else{
      img.style.display = ''
      img.src = it.videoId ? makeThumbUrl(it.videoId) : ''
      if(isMusicPage(currentPageId)){
        const boundary = getMusicFavoriteBoundary(list, index)
        el.classList.toggle('music-priority-favorite-start', boundary.start)
        el.classList.toggle('music-priority-favorite-end', boundary.end)
        const thumbWrap = document.createElement('div')
        thumbWrap.className = 'music-thumb-wrap'
        el.insertBefore(thumbWrap, img)
        thumbWrap.appendChild(img)
        const durationBadge = document.createElement('span')
        durationBadge.className = 'music-duration-badge'
        durationBadge.textContent = Number(it.durationSeconds) > 0
          ? formatMusicDuration(it.durationSeconds)
          : (musicDurationPending.has(it.id) ? '…' : '--:--')
        durationBadge.title = Number(it.durationSeconds) > 0
          ? 'Video duration'
          : (musicDurationPending.has(it.id) ? 'Loading video duration' : 'Duration unavailable')
        thumbWrap.appendChild(durationBadge)
        el.classList.toggle('is-music-queued', musicQueueIds.includes(it.id))
        musicDurationItems.push(it)
      }
    }
    const rawTitle = it.title || it.url
    ttl.textContent = currentPageId==='home' ? rawTitle : applyPageTitleFilters(rawTitle, currentPageId)
    const dateEl = node.querySelector('.date')
    const dateLabel = getItemDateLabel(it)
    if(dateEl){
      dateEl.textContent = dateLabel
      dateEl.style.display = dateLabel ? '' : 'none'
    }
    if(isGymPage(currentPageId)){
      const meta = node.querySelector('.meta')
      const noteButton = document.createElement('button')
      noteButton.type = 'button'
      noteButton.className = `gym-note-btn${it.note ? ' has-note' : ''}`
      noteButton.textContent = it.note ? '✎' : '＋'
      noteButton.title = it.note ? 'Open note' : 'Add note'
      noteButton.addEventListener('click', (event)=>{
        event.stopPropagation()
        openGymItemNote(it)
      })
      if(meta) meta.appendChild(noteButton)
    }
    el.classList.toggle('is-editing', editMode)
    el.classList.toggle('is-selected', selectedItemIds.has(it.id))
    el.classList.toggle('is-range-flag', rangeFlagStartId===it.id || rangeFlagEndId===it.id)
    const viewedKey = getScrollKey(currentPageId, getActiveTabId(currentPageId))
    el.classList.toggle('is-last-viewed', lastViewedItems[viewedKey]===it.id)
    if(currentPageId==='home'){
      el.addEventListener('contextmenu', (ev)=>{
        ev.preventDefault()
        removeItem(it.id)
      })
    }else if(isGymPage(currentPageId)){
      el.addEventListener('contextmenu', (ev)=>{
        ev.preventDefault()
        moveGymItemToOld(it)
      })
    }
    el.addEventListener('click', (event)=>{
      if(dividerInsertMode && currentPageId!=='home'){
        const inserted = addDividerBeforeItem(it.id)
        dividerInsertMode = false
        if(inserted) render()
        return
      }
      if(pageDeleteMode && currentPageId!=='home'){
        removeItem(it.id)
        return
      }
      if(deleteMode && currentPageId==='home'){
        removeItem(it.id)
        return
      }
      if(gymDeleteMode && isGymPage(currentPageId)){
        removeItem(it.id)
        return
      }
      if(editMode){ selectItem(it.id, list); return }
      if(isMusicPage(currentPageId) && event.button !== 0) return
      if(isMusicPage(currentPageId)){
        if(musicQueueMode){
          addMusicItemToQueue(it, 'full')
          return
        }
        markLastViewedItem(it.id)
        openMusicPlayer(it, false)
        return
      }
      if(currentPageId==='home') removeItem(it.id)
      else markLastViewedItem(it.id)
      window.open(it.url, '_blank')
    })

    if(isMusicPage(currentPageId)){
      const favoriteModeEnabled = isMusicFavoriteModeEnabled(currentPageId, getActiveTabId(currentPageId))
      const priorityFavoriteModeEnabled = isMusicPriorityFavoriteModeEnabled(currentPageId, getActiveTabId(currentPageId))
      let rightPressTimer = null
      let rightPressHandled = false
      el.addEventListener('mousedown', (event)=>{
        if(event.button !== 2 || editMode) return
        suppressAudioMusicContextMenuUntil = Date.now() + 5000
        rightPressHandled = false
        if(musicQueueMode) return
        if(favoriteModeEnabled || priorityFavoriteModeEnabled){
          rightPressHandled = true
          return
        }
        rightPressTimer = setTimeout(()=>{
          rightPressHandled = true
          openMusicItemDialog(it)
        }, 600)
      })
      el.addEventListener('mouseup', (event)=>{
        if(event.button !== 2) return
        clearTimeout(rightPressTimer)
        suppressAudioMusicContextMenuUntil = Date.now() + 1500
        if(musicQueueMode && !editMode){
          rightPressHandled = true
          addMusicItemToQueue(it, 'saved')
          return
        }
        if((favoriteModeEnabled || priorityFavoriteModeEnabled) && !editMode){
          promoteMusicItemToFavoriteGroup(it, priorityFavoriteModeEnabled ? 2 : 1)
          return
        }
        if(!rightPressHandled && !editMode){
          markLastViewedItem(it.id)
          openMusicPlayer(it, true)
        }
      })
      el.addEventListener('mouseleave', ()=>clearTimeout(rightPressTimer))
      el.addEventListener('contextmenu', (event)=>{
        event.preventDefault()
        event.stopPropagation()
      }, true)
    }

    // long-press to edit
    let pressTimer = null
    el.addEventListener('mousedown', (event)=>{ if(editMode || event.button !== 0) return; pressTimer = setTimeout(()=>{ manageItemWithPrompt(it.id) },600) })
    el.addEventListener('mouseup', ()=>{ clearTimeout(pressTimer) })
    el.addEventListener('mouseleave', ()=>{ clearTimeout(pressTimer) })

    g.appendChild(node)
  })
  if(isMusicPage(currentPageId)) requestMusicItemDurations(musicDurationItems)
  s.appendChild(g)
  sections.appendChild(s)
}

addPageBtn.addEventListener('click', ()=>{
  if(createMode){
    openCreateForm('Create page', [
      {label:'Page title', placeholder:'e.g. The Lord of the Rings', required:true}
    ], 'Create page', addCreatePage)
    return
  }
  openCreateForm('Add page', [
    {label:'Page title', placeholder:'Page title', required:true}
  ], 'Add page', addPage)
})

if(addLinkBtn){
  addLinkBtn.addEventListener('click', ()=>{
    const showForm = (titleValue='', urlValue='')=>openCreateForm('Add link', [
      {label:'Link title', placeholder:'Title', value:titleValue, required:true},
      {label:'Link URL', type:'url', placeholder:'https://example.com', value:urlValue, required:true, autocomplete:'url'}
    ], 'Add link', (title, urlValue)=>{
      const url = normalizeUrl(urlValue)
      try{
        new URL(url)
      }catch(error){
        showForm(title, urlValue)
        return
      }
      addHeaderLink({title, url})
    })
    showForm()
  })
}

if(deletePageItemsBtn){
  deletePageItemsBtn.addEventListener('click', togglePageDeleteMode)
}

if(mobileNavBackBtn){
  mobileNavBackBtn.addEventListener('click', ()=>{
    if(pdfModeOpen){
      togglePdfMode()
      return
    }
    document.body.classList.remove('mobile-page-open')
  })
}

if(savedPagesBtn){
  savedPagesBtn.addEventListener('click', toggleSavedPagesPanel)
  savedPagesBtn.addEventListener('contextmenu', (ev)=>{
    ev.preventDefault()
    toggleSavedPagesAssignMode()
  })
}

if(sections){
  sections.addEventListener('scroll', ()=>{
    saveScrollPositionForCurrentView()
  }, {passive:true})
}

if(holdDialogBackdropEl) holdDialogBackdropEl.addEventListener('click', closeHoldDialog)
if(holdExitBtn) holdExitBtn.addEventListener('click', closeHoldDialog)
if(createDialogCloseBtn) createDialogCloseBtn.addEventListener('click', closeCreateDialog)
if(createDialogEl){
  const backdrop = createDialogEl.querySelector('.create-dialog-backdrop')
  if(backdrop) backdrop.addEventListener('click', closeCreateDialog)
}
document.addEventListener('keydown', event=>{
  if(event.key==='Escape' && createDialogEl && !createDialogEl.classList.contains('hidden')) closeCreateDialog()
})
if(musicItemDialogEl){
  const backdrop = musicItemDialogEl.querySelector('.hold-dialog-backdrop')
  if(backdrop) backdrop.addEventListener('click', closeMusicItemDialog)
}
if(musicItemSaveBtn) musicItemSaveBtn.addEventListener('click', saveMusicItemSettings)
if(musicItemCancelBtn) musicItemCancelBtn.addEventListener('click', closeMusicItemDialog)
if(musicZoneAddBtn) musicZoneAddBtn.addEventListener('click', ()=>{
  if(musicZonesListEl){
    const zoneNumber = musicZonesListEl.querySelectorAll('.music-zone-row').length + 1
    musicZonesListEl.appendChild(createMusicZoneRow({}, zoneNumber))
  }
})
if(musicPlayerCloseBtn) musicPlayerCloseBtn.addEventListener('click', closeMusicPlayer)
if(musicPlayerFavoriteBtn) musicPlayerFavoriteBtn.addEventListener('click', toggleMusicPlayerFavorite)
if(musicPlayerStartBtn) musicPlayerStartBtn.addEventListener('click', startMusicPlayerAtEnteredTime)
if(musicQueuePlayBtn) musicQueuePlayBtn.addEventListener('click', continueMusicQueue)
if(musicQueueStartFirstBtn) musicQueueStartFirstBtn.addEventListener('click', ()=>startMusicQueue(0))
if(musicPlayerOverlayEl){
  const backdrop = musicPlayerOverlayEl.querySelector('.music-player-backdrop')
  if(backdrop) backdrop.addEventListener('click', closeMusicPlayer)
}
document.addEventListener('keydown', (event)=>{
  if(event.key === 'Escape' && musicPlayerOverlayEl && !musicPlayerOverlayEl.classList.contains('hidden')) closeMusicPlayer()
})

if(noteToggleBtn){
  noteToggleBtn.addEventListener('click', (event)=>{
    event.stopPropagation()
    if(notePanelEl && !notePanelEl.classList.contains('hidden')){
      closeNotebook()
    } else {
      openNotebook()
    }
  })
}
if(journalToggleBtn){
  journalToggleBtn.addEventListener('click', ()=>{
    if(notePanelEl && !notePanelEl.classList.contains('hidden')) closeNotebook()
    setCurrentPage(JOURNAL_PAGE_ID)
  })
}
document.addEventListener('click', (event)=>{
  if(!notePanelEl || notePanelEl.classList.contains('hidden') || notePanelEl.contains(event.target)) return
  closeNotebook()
})
window.addEventListener('resize', resizeNotebook)
if(shelfAddBtn){
  shelfAddBtn.addEventListener('click', ()=>{ createSavedShelf() })
}
if(pdfSourceFormEl){
  pdfSourceFormEl.addEventListener('submit', (event)=>{
    event.preventDefault()
    const source = pdfSourceInputEl.value.trim()
    if(!source){
      setPdfStatus('Enter a PDF path or URL, or choose a file.', true)
      pdfSourceInputEl.focus()
      return
    }
    void openPdfSource(source)
  })
}
if(pdfFileInputEl){
  pdfFileInputEl.addEventListener('change', ()=>{
    const file = pdfFileInputEl.files && pdfFileInputEl.files[0]
    if(!file) return
    if(!/\.pdf$/i.test(file.name) && file.type!=='application/pdf'){
      setPdfStatus('Choose a PDF file.', true)
      pdfFileInputEl.value = ''
      return
    }
    try{
      localStorage.removeItem(PDF_SOURCE_KEY)
      pdfSavedSource = ''
    }catch(error){
      console.error('Failed to clear the saved PDF source', error)
      setPdfStatus('The PDF can be opened, but the previous saved source could not be cleared.', true)
    }
    void openPdfSource('', file)
    pdfFileInputEl.value = ''
  })
}
if(pdfPreviousBtn) pdfPreviousBtn.addEventListener('click', ()=>{ void renderPdfPage(pdfCurrentPage - 1) })
if(pdfNextBtn) pdfNextBtn.addEventListener('click', ()=>{ void renderPdfPage(pdfCurrentPage + 1) })
if(pdfPageInputEl){
  pdfPageInputEl.addEventListener('change', ()=>{
    const page = Number(pdfPageInputEl.value)
    if(!Number.isInteger(page) || !pdfDocument || page<1 || page>pdfDocument.numPages){
      updatePdfControls()
      return
    }
    void renderPdfPage(page)
  })
}
if(pdfZoomOutBtn){
  pdfZoomOutBtn.addEventListener('click', ()=>{
    pdfScale = Math.max(0.5, Math.round((pdfScale - 0.25) * 100) / 100)
    updatePdfControls()
    void renderPdfPage(pdfCurrentPage)
  })
}
if(pdfZoomInBtn){
  pdfZoomInBtn.addEventListener('click', ()=>{
    pdfScale = Math.min(2.5, Math.round((pdfScale + 0.25) * 100) / 100)
    updatePdfControls()
    void renderPdfPage(pdfCurrentPage)
  })
}
if(pdfAddBookmarkBtn){
  pdfAddBookmarkBtn.addEventListener('click', ()=>{
    if(!pdfDocument || !pdfDocumentIdentity) return
    const bookmarks = getCurrentPdfBookmarks()
    const bookmark = {id:uid(), page:pdfCurrentPage, note:pdfBookmarkNoteEl.value.trim()}
    pdfBookmarks[pdfDocumentIdentity] = [...bookmarks, bookmark]
    try{
      savePdfBookmarks()
      pdfBookmarkNoteEl.value = ''
      renderPdfBookmarks()
      setPdfStatus(`Bookmarked page ${pdfCurrentPage}.`)
    }catch(error){
      pdfBookmarks[pdfDocumentIdentity] = bookmarks
      console.error('Failed to save PDF bookmark in browser storage', error)
      setPdfStatus('This bookmark could not be saved. Browser storage may be full.', true)
    }
  })
}
if(noteCloseBtn){
  noteCloseBtn.addEventListener('click', closeNotebook)
}
if(noteTextareaEl){
  noteTextareaEl.addEventListener('input', ()=>{
    resizeNotebook()
    saveNotebookState()
  })
  noteTextareaEl.addEventListener('scroll', saveNotebookState, {passive:true})
}

window.addEventListener('keydown', (ev)=>{
  if(ev.key!=='Escape') return
  closeHoldDialog()
  closeMusicItemDialog()
  closeTitleFilterOverlay()
  closeGymItemNote()
  if(notePanelEl && !notePanelEl.classList.contains('hidden')) closeNotebook()
})

// handle url params (extension will open app with params)
function handleParams(){ const p = new URLSearchParams(location.search); if(p.has('videoId')){
  const videoId = p.get('videoId'); const title = p.get('title')? decodeURIComponent(p.get('title')) : '';
  const url = `https://www.youtube.com/watch?v=${videoId}`
  addItem({url,title:title||`YouTube video ${videoId}`,videoId,pageId:'home',created:new Date().toISOString()})
}
  if(p.has('openPage')){
    const targetPage = normalizePageId((p.get('openPage') || '').trim())
    if(targetPage === LIBRARY_PAGE_ID) setCurrentPage(LIBRARY_PAGE_ID)
    if(targetPage === GYM_PAGE_ID) setCurrentPage(GYM_PAGE_ID)
    if(targetPage === JOURNAL_PAGE_ID) setCurrentPage(JOURNAL_PAGE_ID)
    if(targetPage === CARBS_PAGE_ID) setCurrentPage(CARBS_PAGE_ID)
    if(targetPage === MUSIC_PAGE_ID) setCurrentPage(MUSIC_PAGE_ID)
  }
  // remove params from url
  if(location.search) history.replaceState({},document.title,location.pathname)
}

window.addEventListener('load', ()=>{
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('./sw.js')
      .then(reg=>{ swRegistration = reg })
      .catch(()=>{})
  }
  if(!pages.length){
    pages = []
    savePages()
  }
  ensureLibraryPageExists()
  ensureGymPageExists()
  ensureJournalPageExists()
  ensureFinancesPageExists()
  ensureCarbsPageExists()
  ensureMusicPageExists()
  ensureAudioPageExists()
  if(gymChannels.length) saveGymChannels()
  ensurePageTabIntegrity()
  currentPageId = 'home'
  saveCurrentPageId()
  renderLeftNav()
  syncSavedPagesButton()
  syncPageDeleteModeButton()
  exposeChronologyDebug()
  console.info('[chrono] helpers ready: ytChronoEnableDebug(), ytChronoDisableDebug(), ytChronoDumpJson(), ytChronoDumpCopy(), ytChronoRefreshCurrentTab(), ytChronoLogCurrentTab(), ytChronoCopyCurrentTab(), ytChronoDownloadCurrentTab(), ytChronoOpenCurrentTab()')
  applyTheme(loadThemeIndex())
  renderHeaderLinks()
  handleParams()
  savedLinks = loadSavedLinks()
  renderSavedLinks()
  render()
  void repairGenericYouTubeTitles()
  restoreScrollPositionForCurrentView()
})
