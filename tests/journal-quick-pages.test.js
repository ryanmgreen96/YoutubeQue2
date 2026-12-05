const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const appSource = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8')
const context = vm.createContext({uid: (()=>{let id = 0; return ()=>`id-${++id}`})()})

for(const name of ['createQuickJournalPage', 'normalizeQuickJournalPages']){
  const expression = new RegExp(`function ${name}\\([\\s\\S]*?\\n\\}`)
  const match = appSource.match(expression)
  assert.ok(match, `${name} should exist`)
  vm.runInContext(match[0], context)
}

test('new quick journal pages start with one empty Notes tab', () => {
  const page = context.createQuickJournalPage('Ideas')

  assert.equal(page.title, 'Ideas')
  assert.equal(page.tabs.length, 1)
  assert.equal(page.tabs[0].title, 'Notes')
  assert.equal(page.activeTabId, page.tabs[0].id)
  assert.deepEqual(Array.from(page.tabs[0].notes), [])
})

test('quick journal pages normalize note text and collapse state', () => {
  const [page] = context.normalizeQuickJournalPages([{
    id: 'page-1',
    title: '  Ideas  ',
    activeTabId: 'missing-tab',
    tabs: [{
      id: 'tab-1',
      title: '  Inbox  ',
      notes: [
        {id: 'note-1', text: ''},
        {id: 'note-2', text: 'Keep this'.repeat(100), collapsed: true},
        {id: 'note-3', text: 'Expanded note', collapsed: 'yes'}
      ]
    }]
  }, {id: 'empty-title', title: '  '}])

  assert.equal(page.title, 'Ideas')
  assert.equal(page.activeTabId, 'tab-1')
  assert.equal(page.tabs[0].title, 'Inbox')
  assert.deepEqual(Array.from(page.tabs[0].notes, note=>note.text), ['', 'Keep this'.repeat(100), 'Expanded note'])
  assert.deepEqual(Array.from(page.tabs[0].notes, note=>note.collapsed), [false, true, false])
})
