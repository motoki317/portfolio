import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('Each visual rating needs a spoken score', () => {
  const html = readFileSync('docs/.vitepress/dist/index.html', 'utf8')
  const ratings = [...html.matchAll(/role="img" aria-label="(\d+) out of (\d+) stars"(.*?)<\/li>/gs)]
  assert.ok(ratings.length, 'Expected accessible skill ratings')
  for (const [, filled, max, icons] of ratings) {
    assert.equal(Number(filled), [...icons.matchAll(/fas fa-star /g)].length)
    assert.equal(Number(max), [...icons.matchAll(/fa-star /g)].length)
  }
  assert.equal(ratings.reduce((sum, rating) => sum + Number(rating[2]), 0), [...html.matchAll(/fa-star /g)].length)
})
