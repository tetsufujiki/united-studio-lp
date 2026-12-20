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
