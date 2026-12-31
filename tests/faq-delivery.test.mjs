import assert from 'node:assert/strict'
import test from 'node:test'
import { load } from './load-module.mjs'

const { faqSections, generateFAQPageSchema } = load('../lib/faq-data.ts')

test('later exports have one answer with the fee distinction and a link to the current rates in both FAQ and JSON-LD', () => {
  const data = faqSections.find(section => section.id === 'data')
  const exports = data.items.filter(item => /後日|先日|別テイク/.test(item.question))
  assert.equal(exports.length, 1)
  const [item] = exports
  assert.equal(item.supportingLink.href, 'https://reserve.united-studio.com/terms#article-8')
  const schema = generateFAQPageSchema().mainEntity.filter(entry => entry.name === item.question)
  assert.equal(schema.length, 1)
  assert.ok(schema[0].acceptedAnswer.text.includes(item.answer))
  assert.ok(schema[0].acceptedAnswer.text.includes(item.supportingLink.href))
  assert.match(item.answer, /録音データが残っていれば/)
  assert.match(item.answer, /次回のご予約時間内.*追加料金はかかりません/)
  assert.match(item.answer, /予約時間外.*有料/)
  assert.doesNotMatch(item.answer, /[0-9,]+円/)
})
