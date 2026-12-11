import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('The portfolio entry should identify the generator used by the build', () => {
  const html = readFileSync('docs/.vitepress/dist/works.html', 'utf8')
  const generator = JSON.parse(readFileSync('package.json', 'utf8')).scripts.build.split(' ')[0]
  assert.ok(html.split('href="https://github.com/motoki317/portfolio"')[1].split('</li>')[0].toLowerCase().includes(generator))
})
