import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'
import vm from 'node:vm'
import ts from 'typescript'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { pricingEdition } from '../lib/rec-pricing.mjs'

const url = new URL('../components/cta-section.tsx', import.meta.url)
function renderEdition(edition) {
  const exports = {}
  vm.runInNewContext(ts.transpileModule(readFileSync(url, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText, { exports, require: createRequire(url), process: { env: { REC_PRICE_EDITION: edition } } })
  return { exports, html: renderToStaticMarkup(React.createElement(exports.CtaSection)) }
}

const { exports, html } = renderEdition('january')
const text = html.replace(/<[^>]*>/g, '')

test('fixes the current booking and FAQ tones without changing the booking link', () => {
  const booking = renderToStaticMarkup(React.createElement(exports.OnlineBookingSection, { newTone: true }))
  assert.match(booking, /class="bg-white py-16/)
  assert.match(booking, /href="https:\/\/reserve.united-studio.com\/"/)
  const page = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8')
  assert.match(page, /<CtaSection \/>/)
  assert.match(page, /<OnlineBookingSection newTone \/>/)
  assert.match(page, /<FAQSection newTone \/>/)
})

test('build editions change at midnight in Japan', () => {
  for (const [time, edition] of [
    ['2027-01-09T14:59:59Z', 'january'], ['2027-01-09T15:00:00Z', 'announcement'],
    ['2027-01-31T14:59:59Z', 'announcement'], ['2027-01-31T15:00:00Z', 'february'],
  ]) assert.equal(pricingEdition(new Date(time)), edition)
})

test('keeps announcements separate from the effective two-hour table', () => {
  assert.match(text, /1月31日ご利用分まで/)
  assert.doesNotMatch(text, /15,000|19,000/)
  const content = edition => renderEdition(edition).html.replace(/<[^>]*>/g, '')
  const notice = content('announcement')
  assert.match(notice, /17時前¥14,000¥18,000/)
  assert.match(notice, /2027年2月1日ご利用分.*16:00・16:30開始は平日15,000円、土日祝19,000円/)
  const feb = content('february')
  assert.match(feb, /平日・15:30までの開始の場合.*初回LINEクーポン適用で ¥12,000〜/)
  assert.match(feb, /15:30まで¥14,000¥18,00016:00・16:30¥15,000¥19,00017:00以降¥16,000¥20,000/)
  assert.doesNotMatch(feb, /1月31日|17時前/)
})

test('does not switch pricing at request time', () => {
  const page = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8')
  assert.doesNotMatch(page, /connection\(|new Date\(|isNewPricingVisible/)
})

test('shows engineer and all included services next to the session price', () => {
  assert.match(text, /録音も、仕上げも、撮影も。この料金に。/)
  for (const label of ['エンジニア付き', 'レコーディング', '編集', 'ピッチ・リズム修正', 'ミックス', 'マスタリング', '撮影']) {
    assert(text.includes(label))
  }
  assert.match(text, /ご予約時間内/)
  assert.match(text, /2時間の予約/)
  assert.doesNotMatch(text, /2時間のレコーディング/)
  assert(!text.includes('追加料金なし'))
})

test('keeps the four two-hour rates and start-time conditions explicit', () => {
  const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].map(m => m[1].replace(/<[^>]*>/g, ''))
  assert.deepEqual(rows, ['開始時刻平日土日祝', '17時前¥14,000¥18,000', '17時以降¥16,000¥20,000'])
  assert.match(text, /平日・17時前開始の場合/)
})

test('opens the two-hour calendar first and keeps the complete course list available', () => {
  const links = [...html.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)]
  assert.deepEqual(links.map(([, href, label]) => [href, label.trim()]), [
    ['https://reserve.united-studio.com/book?plan=9d4360eb-70d2-490c-82ec-970da927c1e3', '2時間の空き状況を見る'],
    ['https://reserve.united-studio.com/', '3時間以上・全コースの料金を見る'],
  ])
  assert.equal((html.match(/data-inline-booking/g) || []).length, 2)
  for (const old of ['ALL-INCLUSIVE', 'Pro Standard', 'Duration', '2026年11月1日', '2026年10月31日']) {
    assert(!text.includes(old))
  }
  assert.equal((html.match(/id="all-inclusive-heading"/g) || []).length, 1)
})
