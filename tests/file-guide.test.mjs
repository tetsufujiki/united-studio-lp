import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import sharp from "sharp"

const source = readFileSync(new URL("../app/guide/file-guide.tsx", import.meta.url), "utf8")

test("guide keeps both public fragments, booking destination and confirmation text", () => {
  for (const text of ["file-upload", "file-download", "https://reserve.united-studio.com/account/files",
    "送信内容を確認", "スタジオに送信しました。", "30日間"]) assert.ok(source.includes(text))
  assert.match(source, /aria-expanded=/)
  assert.match(source, /aria-controls=/)
})

test("all six local screenshots match reserved layout dimensions", async () => {
  const heights = [...source.matchAll(/height: (\d+), box:/g)]
  assert.equal(heights.length, 6)
  for (const [i, match] of heights.entries()) {
    const file = readFileSync(new URL(`../public/file-guide/${i}.webp`, import.meta.url))
    const meta = await sharp(file).metadata()
    assert.deepEqual([meta.format,meta.width,meta.height], ["webp",692,2*Number(match[1])])
  }
})
