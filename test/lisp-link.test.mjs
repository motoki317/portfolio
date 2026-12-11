import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('The interpreter link should name its destination', () => {
  const html = readFileSync('docs/.vitepress/dist/works.html', 'utf8')
  assert.match(html, /href="https:\/\/github\.com\/motoki317\/(lisp-interpreter)"[^>]*>\1<\/a>/)
})
