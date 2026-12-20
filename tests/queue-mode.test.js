const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const backgroundSource = fs.readFileSync(path.join(__dirname, '..', 'background.js'), 'utf8')

function loadPublishedDateLookup() {
  const publishedDates = {
    'first-video': '2024-05-01T12:00:00.000Z',
    'second-video': '2023-08-15T09:30:00.000Z'
  }
  const requestedVideoIds = []
  const context = vm.createContext({
    Date,
    URL,
    safeText: (value) => (typeof value === 'string' ? value.trim() : ''),
    fetchYouTubePlayerData: async (videoId) => {
      requestedVideoIds.push(videoId)
      return {publishedAt: publishedDates[videoId]}
    },
    extractPublishDateFromYouTubePayload: (payload) => payload.publishedAt || ''
  })
  const start = backgroundSource.indexOf('async function fetchPagePublishedAt')
  const end = backgroundSource.indexOf('function openQueueTabFor', start)
  assert.notEqual(start, -1)
  assert.notEqual(end, -1)
  vm.runInContext(backgroundSource.slice(start, end), context)
  return {context, requestedVideoIds}
}

test('right-click queue date lookup uses each clicked video URL', async () => {
  const {context, requestedVideoIds} = loadPublishedDateLookup()

  const firstDate = await context.fetchPagePublishedAt(
    'https://www.youtube.com/watch?v=first-video'
  )
  const secondDate = await context.fetchPagePublishedAt(
    'https://www.youtube.com/watch?v=second-video'
  )

  assert.equal(firstDate, '2024-05-01T12:00:00.000Z')
  assert.equal(secondDate, '2023-08-15T09:30:00.000Z')
  assert.deepEqual(requestedVideoIds, ['first-video', 'second-video'])
})
