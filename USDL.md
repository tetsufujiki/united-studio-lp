# rec｜現行デザインと継承記録

[全社の管理索引](https://github.com/tetsufujiki/usi-creative-system/blob/74377188f6d6bce271458b90da80ade27cbcfae1/USDL_INDEX.md) ｜ サイト固有・版番号なし。固定版は参照用で、アプリから読み込まない。通信不可時は取得済みの usi-creative-system で git show 74377188f6d6bce271458b90da80ade27cbcfae1:USDL_INDEX.md を読む。未取得なら固有資料の確認まで。

## 採用基準
録音を検討する人に音と場所を想像してもらい、料金・評判・所在地を確かめて予約へ進める。短く具体的に録音の条件を伝える。リポジトリ名や旧READMEのlp-2ではなくrecドメインで識別する。

- --usi-sand #F2EDE3、--usi-ink #14161C、--usi-cream #F4EFE6。--usi-accent #D05A1Eは要点、--usi-booking #AD4619は予約。styles/globals.cssの汎用色を採用値と取り違えない。
- ローカルNoto Sans JP Regular/Bold。components/hero-section.tsx はmax-w-6xl、左右6→12→16、85svh下寄せからmd:90svh中央へ。見出しclamp(1.8rem,5.2vw,3.5rem)太字、行高1.3。cinematic-background.tsx の映像上でも文字を読めるようにし、動き低減時も情報を残す。
- fd8b132のヘッダー・予約CTA・フッターの関係を維持。components/mobile-nav-menu.tsx、cta-section.tsx、location-section.tsx、footer-section.tsx 参照。スマホで #access-heading に飛んだ際の電話と地図、押下領域を確認。

## 変更履歴

- 2026-12-20 JST 公開確認｜利用ガイド03：ReserveのUIを切り出すB案を採用。送付は緑、受取は青。操作対象を区別する指先付きB-2を採用。実装 e8d837f、main d3a381d。Chrome・WebKitで送付／受取アンカー、画像、配信整合性を確認。[更新条件と再生成](design/file-guide/MAINTENANCE.md)
2026-12-18 JST｜[基準実装 1b2c26b](https://github.com/tetsufujiki/united-studio-lp/tree/1b2c26bf62c284a29f48b8dafdd7f26043f5d11b)。GitHub Production 8656026900 success、[公開トップ](https://rec.united-studio.com/) HTTP 200。既存の正式採用表現を維持するため記録。全画面の視覚試験や全草案の採用を意味しない。共通原則の一括適用なし。

[CSS](app/globals.css)・[書体](app/layout.tsx)・[構成](app/page.tsx)が値の確認先。重要な改定は日付／対象・理由／値と例外／実装SHA／検証／公開確認日・未反映事項を追記。軽微な修正はコミット履歴で足りる。

### スマホの予約入口（採用・公開確認済み）

2026-12-31 JST｜実装 595c059b0a3e225ffc7c129215fe978b5cb45ef8。料金比較後の選び直しを減らすため、[料金欄](components/cta-section.tsx)の主ボタンは2時間のカレンダーへ直結し、直下に全コースのリンクを残す。[冒頭](components/hero-section.tsx)は幅360px未満で左右16px、上下80px・40px、見出し1.55remとし、最初の画面に予約ボタンが収まるようにした。既存の写真、色、予約・LINEの順序を継承。検証用静的版を320・360・375・390・1440pxで確認。320×568pxで予約ボタン全体を表示。2026-12-31 JST、[PR68](https://github.com/tetsufujiki/united-studio-lp/pull/68) のmain 2d802acac9e958f3eb3fe1b3149a591b7125e5b8、Worker v15（5f9cab9c-0886-4863-abc2-32ac607d4a10）を100％配信。公開版の主要5応答、JS・CSS 15点、レビュー稼働を照合。Chromiumの320×568pxで初期ボタン全体の表示と2時間コースへの遷移、全コースのリンクを確認。実機検証・予約送信は行っていない。

### 制作体制と料金への導線

2027-01-01 JST 公開確認｜実装 723c844ffcb1d068fcbad4660e1968a378e882b1。初訪問時に担当体制と利用日の料金を把握しやすくするため、冒頭の写真を画面幅に合わせ、制作体制から全体実績へつなぎ、モバイルメニューに料金入口を追加。TOP・ガイドの料金は利用日を明示し、レビュー平均は取得できた場合のみ表示。Chrome系・WebKitの検証、39テスト、型検査、本番静的版の照合、予約・LINEリンクとレビュー稼働を確認。Worker e3e5750a-0ce1-439f-bb67-0a4a383ce367。2月料金は公開確認対象外。
