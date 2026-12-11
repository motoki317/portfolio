import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('Works keeps the NASTrend project without its retired demo', () => {
  const html = readFileSync('docs/.vitepress/dist/works.html', 'utf8')
  assert.doesNotMatch(html, /href="[^"]*nastrend\.morning-chun-friends\.trap\.show/)
  assert.match(html, /<li>NASTrend\s*<ul><li>[^<]*すごい熱いSNS/)
})
