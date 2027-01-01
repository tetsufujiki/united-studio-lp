# rec｜Cloudflare 配信と検証

正式配信は Cloudflare Workers の `usi-rec-static`。[通常運用基準](https://github.com/tetsufujiki/usi-infrastructure/blob/main/maintenance.md)・[配信台帳](https://github.com/tetsufujiki/usi-infrastructure/blob/main/README.md) と照合する。Actions は検査用。承認された main の本番成果物と設定を確認し、対象 Worker のみ切り替える。公開応答と配信版を照合して台帳に記録する。通常の復旧先は直前の正常な Cloudflare 版。旧 Vercel は保全し、[例外復旧](https://github.com/tetsufujiki/usi-infrastructure/blob/main/handoff09.md) は別承認。通常の公開・復旧で DNS・メール・他ホストの設定を変更しない。

移行時点の基点は 4b991ca。旧Vercelのプロジェクト、Blob、環境変数、ドメインを復旧用に維持。検証と公開承認は別。

## 再現と検査

1. 新しい作業場で Node 24、pnpm 11、pnpm install --frozen-lockfile --ignore-scripts。既存の生成物や他の作業場の依存を流用しない。
2. `USI_STAGE=validation node delivery/build.mjs` の後、`node delivery/integrity.mjs validation`。続けて `pnpm exec tsc --noEmit --incremental false` と `node --test tests/*.test.mjs`。アプリ既存設定でビルド時の型検査が省略されるため別途必須。
3. 新しい検証の承認範囲でのみ `node delivery/check-edge.mjs <WranglerのJSエントリー絶対パス>`。専用検証Workerへアップロードし、送信元の手元でのみ生成した一時認証を使用（サーバ側はダイジェスト比較、最長15分）。匿名・期限外404、noindex、計測を抑制。失敗時は認証付き/なし、世代と経過時間を確認。秘密やレスポンス本文は記録しない。
4. 本番用生成の確認だけなら `USI_STAGE=production node delivery/build.mjs` → `node delivery/integrity.mjs production`。別ステージのoutと混用しない。配信前は必ず新規ビルド。USI_STATICはビルド内部で有効化、通常のNext.jsは維持。GA4/GTMの既存IDを継承し、本番HTTPS・正規ホストだけ計測。USI_STAGE未指定時のみVERCEL_ENVを参照。広告試験送信はしない。
5. /、/guide、/faq、robots、sitemap、404、JSON-LD、OGP、予約とLINE、計測除外、PC/スマホの背景・動き・写真を確認。料金・告知の公開日は運用資料と突合し、未解禁の変更が含まれる場合は停止。文言検査だけで公開しない。

## 料金表示の切り替え（2027年・日本時間）

本番ビルドは当日版と残りの版を同じNextビルドIDで静的生成する。1月10日0時からは現行の2時間総額表＋予告、2月1日0時からは時間単価表（予約は2時間から）。Workerの時計でリクエスト時にTOP・ガイド・Next遷移用データ・sitemapを同じ版に振り分ける。開いたままのページは再読み込みで更新。端末時計、Cron、再デプロイは不要。

`out` と同時に生成した `work/price-assets.json` を必ず同一ビルドで利用。後続版はハッシュ別に配置し、外部からの /__rec-rates/* は404。検証版を混ぜない。切替日をまたぐ再公開では新規ビルドと照合を行う。2月以降のビルドに旧版は含めない。切替後にそれ以前のスケジュール未対応Workerへ戻すと旧料金が出るため、復旧時も表示を確認する。
先行確認は `USI_STAGE=validation USI_PRICE_PREVIEW=announcement node delivery/build.mjs`（january / announcement / february）。本番では版の指定不可。検証用成果物は公開しない。

## 資産と更新

- public/assets/rec の U87、studio0、usi、sv2_4 は公開Blobと同一SHA-256のJPEG（合計2,240,998 bytes）。元の権利情報を保持し旧URLを維持。表示用は静的版のみ実際のsrcsetからWebPを生成、拡大なし。元画像変更時はURL世代を分けるか配信後に対象URLの更新を確認。
- Workers Cron が毎日04:19 JSTに公開APIのみを読み、rec専用Durable Objectに表示用3件以下と全公開件数・平均評価（取得時のみ）を保存。初回は取得時にも初期化。前日と同一なら鮮度のみ更新。レビューを配信成果物やGitに埋め込まない。クライアントは同一オリジン /api/reviews を一度取得し表示。JS無効・長期障害時も一覧リンクを維持。旧 Vercel の24h ISRは現行の更新周期に含めない。
- 入力不正・空・通信エラーは直前の正常版を維持。48時間で表示停止。削除・非公開・修正は次の正常取得で差し替え。全削除の疑い・緊急非公開は即時に公開元とキャッシュを照合し、必要時は対象APIを一時503にしてリンクのみにする。旧版に顧客本文を戻さない。
- /api/reviews/health は26時間超過または失敗で503。05:41 JSTにActionsがチェック。GitHubの失敗通知を担当者が購読し、失敗時は公開API・Cron・Worker版とREVIEWSを確認。再実行は対象WorkerのCron時刻を一時追加して成功確認後に元へ戻す。Actions再実行は状態確認のみ。
- 検証は node delivery/drill.mjs <Wrangler JS> で検証用だけをA→B→A。本番は承認済みmainで検査後、delivery/production.jsonc で非配信版を登録し、REVIEWS・定時処理・設定の一致を確認後、承認済みの版だけに切り替える。専用Route rec.united-studio.com/* は管理画面で維持。公開後 node delivery/integrity.mjs production --live とhealth、予約・LINE・404を確認。不具合は直前正常版に復帰。他社移行時はout、_headers相当、旧URL応答と公開レビューAPI・日次更新を移植。
