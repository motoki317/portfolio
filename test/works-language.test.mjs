import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('Assistive technology needs the language of the project descriptions', () => {
  const html = readFileSync('docs/.vitepress/dist/works.html', 'utf8')
  assert.match(html, /<article lang="ja">[\s\S]*traP[\s\S]*<\/article>/)
})
