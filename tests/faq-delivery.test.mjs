import assert from 'node:assert/strict'
import test from 'node:test'
import { load } from './load-module.mjs'

const { faqSections, generateFAQPageSchema } = load('../lib/faq-data.ts')

test('later exports have one answer with timing, fees and exceptions in both FAQ and JSON-LD', () => {
  const data = faqSections.find(section => section.id === 'data')
  const exports = data.items.filter(item => /後日|先日|別テイク/.test(item.question))
  assert.equal(exports.length, 1)
  const [item] = exports
  assert.equal(item.supportingLink.href, 'https://reserve.united-studio.com/terms#article-8')
  const schema = generateFAQPageSchema().mainEntity.filter(entry => entry.name === item.question)
  assert.equal(schema.length, 1)
  assert.ok(schema[0].acceptedAnswer.text.includes(item.answer))
  assert.ok(schema[0].acceptedAnswer.text.includes(item.supportingLink.href))
  for (const phrase of ['残っていれば', '次回のご予約時間内', '実際に作業を始める日時',
    '平日　7,000円', '土日祝の17時前　9,000円', '土日祝の17時以降　10,000円',
    '1時間を超える', 'お見積もり', '再ダウンロード', '納品漏れ']) {
    assert.ok(item.answer.includes(phrase), phrase)
  }
})
