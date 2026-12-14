# YoutubeQue2

A simple queue app and browser extension for YouTube videos and saved links.

## Files

- `index.html`, `styles.css`, `app.js`: web app
- `manifest.json`, `background.js`, `contentScript.js`: existing YouTube queue extension
- `library-extension/`: separate **Library** browser extension and saved-items viewer

## Quick setup

1. Push this repository to GitHub.
2. Enable GitHub Pages (Settings -> Pages, source: `main` branch, `/root`).
3. Load the root folder as an unpacked extension to use the existing YouTube queue extension.
   When opening `index.html` from a `file://` URL, enable the extension's **Allow access to file URLs** setting so Music duration lookup can use the extension.
4. To install **Library** separately, load the `library-extension/` folder as another unpacked extension.

## Usage

- Click the **Library** extension button to open the wider viewer. Right-click its toolbar icon and choose **Save current tab to Library** to save the open page or video; hold Ctrl while choosing that save action to also close the tab. A small check badge confirms a successful save and clears when the viewer opens. You can also right-click a YouTube video, page, or sidebar video and choose **Save to Library**. YouTube videos go to **Video** with their title and channel; if page metadata omits the channel, the extension also checks YouTube's public oEmbed metadata. A channel name without a URL is still enough to group the video. Other pages and links go to **Book**. Create a custom channel or Book group to start item-selection mode; to select it later, right-click the group. Click videos or books in **All videos**/**All items** to add them. Grouped items leave the normal All view; while selecting, all items remain available to move between groups. Right-click the group again to finish; hold a group and confirm to delete it. Videos without a channel stay in **All videos**; there is no separate Uncategorized category.
- Right-click a web page, link, or PDF and choose **Save to Library** to save it to **Book**.
- To open saved local PDFs from the extension, enable **Allow access to file URLs** in the Library extension's details in Edge.
- The **Library** extension stores its items independently from the existing YouTube queue extension and website. Its popup is the library viewer; saving can be started from the extension icon's context menu or a page/video context menu.
- The web app reads URL parameters and adds items to local storage.
- On the Music page, hold a tab name to enter tab reorder mode. Left-click a tab to move it one position left, right-click to move it one position right, and hold a tab again to exit. Each tab has a **★** favorite mode and a distinct **✦** priority-favorite mode. Turn one on and right-click a video to move it to the top of its group without changing your scroll position; priority favorites appear after regular favorites and before non-favorites.
- Use the **▶** button beside Music's favorite mode to collect videos from any Music tab into one queue. Left-click it to enter or preview the queue; right-click it to clear the queue and exit selection mode. In queue mode, left-click a video to add its full-length version; right-click to add its saved start time/zones. Right-click a video outside queue mode to play its saved zones (or saved start time). Long-press right-click a video to edit its start time and zones. Playback zones are separate Start/End blocks; blocks play in order, and an empty End plays through the end of the video. Click a queued item to move it up and right-click it to move it down, then choose **Start from first** or **Continue from current**. The currently playing item is highlighted when the player API is available. Queue playback does not depend on duration lookup; YouTube advances through the embedded playlist when its player API is unavailable for items without zones. Music thumbnails show each video's duration in `minutes:seconds` format.
- In the web app, hold an icon in the top bar to open its controls. Use the arrows to reorder it, choose another row to move it, or enter an icon URL/domain and select **Save icon**.
- Hold one of the feature buttons in the lower-left icon bar (Library, Gym, Journal, Carbs, Music, Audio, or PDF Reader) to change its emoji/label or move it up and down. These settings are saved in the browser.
- Click the **📓** button on the right sidebar edge to open Journal. Use **+ New page** to create a titled page, right-click its title to rename it, and add tabs with **+**. Each tab can hold single-line notes; use its **+** button or press Enter in a note to add another. Pages, tabs, and notes are saved in the browser.
- Select the PDF icon in the lower icon bar to open the full-screen PDF reader; select it again to return to the site. Open a PDF by choosing a file, entering a path such as `pdfs/document.pdf` for a file hosted with the site, or entering a public HTTP(S) URL. Online files must permit cross-origin access for PDF.js. Page bookmarks and notes are stored in that browser; selected local files must be chosen again after a reload.
- Select the movie icon in the lower-left icon bar to switch between the normal links and the create workspace. In create mode, use **+** to add a page and the **+** beside the tabs to choose a blank or film tab. Hold a tab to change its type. Film tabs accept a public HTTP(S) MP4 URL, play the film, and save timestamp bookmarks with a frame thumbnail when browser cross-origin access allows it; otherwise the timestamp is saved. Changing the MP4 URL clears that tab's bookmarks. Created pages, tabs, and bookmarks are saved in browser storage and display stable IDs for referring to them. Reloading returns to the normal link sidebar.
- The red cross icon opens the Audio page. Add MP3 files to `audio/` and push them to the `main` branch; the page discovers them from GitHub when it loads. Use **+** to add an item with a title, optional MP3, and optional script. Click an item's title to play it; right-click to edit its title, MP3, or script. Hold right-click for two seconds to delete the item. Audio items and scripts are saved in the browser, and **Refresh MP3s** reloads the folder listing.
- Click the small circle at the top-center of the viewer to see the live Maple Ridge time and date-specific Moon rise, transit, and set positions, plus sunrise and sunset. Use the date field or arrows to choose a day; event times use the `America/Vancouver` timezone. Calculations use the [Astronomy Engine](https://github.com/cosinekitty/astronomy) browser library from jsDelivr, so no API key or server is needed; the library is loaded from the CDN when the page opens.
