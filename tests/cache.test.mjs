import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import ts from 'typescript'
import { load } from './load-module.mjs'

// Independent policy: do not derive the expectation from either production setting.
const dayInSeconds = 24 * 60 * 60

test('homepage ISR exports a static 24-hour literal', () => {
  const source = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8')
  const page = ts.createSourceFile('page.tsx', source, ts.ScriptTarget.Latest)
  const declaration = page.statements
    .filter(ts.isVariableStatement)
    .filter(s => s.modifiers?.some(m => m.kind === ts.SyntaxKind.ExportKeyword))
    .filter(s => s.declarationList.flags & ts.NodeFlags.Const)
    .flatMap(s => [...s.declarationList.declarations])
    .find(d => ts.isIdentifier(d.name) && d.name.text === 'revalidate')
  const value = declaration?.initializer
  assert.ok(value && ts.isNumericLiteral(value), 'Expected export const revalidate = <number>')
  assert.equal(Number(value.text), dayInSeconds)
})

test('public reviews use the text-first endpoint and a 24-hour cache', async () => {
  const calls = []
  const payload = { reviews: [], average_rating: 0, total_count: 0 }
  const { fetchReviews } = load('../lib/reviews-api.ts', async (url, options) => {
    calls.push({ url, options })
    return { ok: true, json: async () => payload }
  })

  // Assertions inside the mock would be caught as network failures by fetchReviews.
  const result = await fetchReviews()
  assert.equal(calls.length, 1)
  const { url, options } = calls[0]
  const request = new URL(url)
  assert.equal(request.origin + request.pathname, 'https://reserve.united-studio.com/api/public/reviews')
  assert.deepEqual(request.searchParams.getAll('limit'), ['3'], 'limit')
  assert.deepEqual(request.searchParams.getAll('prefer_text'), ['true'], 'prefer_text')
  assert.equal(options?.next?.revalidate, dayInSeconds)
  assert.deepEqual(result, payload)
})
