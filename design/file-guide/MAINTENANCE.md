# ガイド03｜Reserve画面との照合
参照 tetsufujiki/usi-reserve-v0 a4889dc。components/account/customer-files.tsx、components/exchange-media.tsx、lib/exchange-media.ts、lib/exchange-pcm.ts、tools/file-exchange/{customer,delivery}.sql。
操作名・配置・配色・送信条件・完了表示・メディア対応・保存期限・遷移先が変わるときはrecにも連絡。文言、alt、図、強調位置、テストを同時に点検する。公開サイトは同梱WebPのみ使用。

## 再生成（開発専用）
recルートでNode24、pnpm 10/11、固定lockでインストール。別の検証環境にPlaywright 1.61.1とChromeを用意し、そのnode_modulesをNODE_PATHに、参照commitのあるReserve cloneをRESERVE_REPOに指定。
1. node design/file-guide/render.cjs "$RESERVE_REPO"
2. node design/file-guide/crop.cjs
3. 生成した6枚を確認し、node --test tests/file-guide.test.mjs。USI_STAGE=validation node delivery/build.mjs で静的再確認。

信頼済みの参照コミットのみを使用。顧客画面のReact部品を送受信なしで描画。選択・確認・再生可能状態を固定し、架空の2027/1/16 13–15時、伴奏.wav、星空.wavを使用。Chrome 390px幅・2倍、余白16px、Hiragino Sans。実アプリ全体の撮影ではない。crop.cjsのCSSピクセル座標を2倍し可逆WebP化。file-guide.tsxのboxは左・上・幅・高さの%。枠とポインターはCSS/SVG。受取日時には指先を付けない。画像更新時は320〜1440pxで照合し、公開後にUSDL履歴を確定。
