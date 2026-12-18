import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { outputs } from '../scripts/generate.ts'

test('commits what the token source generates, after the contrast lint of every context', async () => {
  for (const { filename, contents } of await outputs()) {
    assert.equal(contents, readFileSync(new URL(`../${filename}`, import.meta.url), 'utf8'), filename)
  }
})
