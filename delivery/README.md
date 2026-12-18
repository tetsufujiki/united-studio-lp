# rec：静的配信候補（本番未承認）

基点 4b991ca。現在の配信・既存レビュー更新はVercelのまま。専用ブランチでのみ検証。承認前は本番接続、公開ワークフローの有効化、料金変更、既存Blob削除をしない。

## 再現と検査

1. 新しい作業場で Node 24、pnpm 11、pnpm install --frozen-lockfile --ignore-scripts。既存の生成物や他の作業場の依存を流用しない。
2. `USI_STAGE=validation node delivery/build.mjs` の後、`node delivery/integrity.mjs validation`。続けて `pnpm exec tsc --noEmit --incremental false` と `node --test tests/*.test.mjs`。アプリ既存設定でビルド時の型検査が省略されるため別途必須。
3. 新しい検証の承認範囲でのみ `node delivery/check-edge.mjs <WranglerのJSエントリー絶対パス>`。専用検証Workerへアップロードし、送信元の手元でのみ生成した一時認証を使用（サーバ側はダイジェスト比較、最長15分）。匿名・期限外404、noindex、計測を抑制。失敗時は認証付き/なし、世代と経過時間を確認。秘密やレスポンス本文は記録しない。
4. 本番用生成の確認だけなら `USI_STAGE=production node delivery/build.mjs` → `node delivery/integrity.mjs production`。別ステージのoutと混用しない。配信前は必ず新規ビルド。USI_STATICはビルド内部で有効化、通常のNext.jsは維持。GA4/GTMの既存IDを継承し、本番HTTPS・正規ホストだけ計測。USI_STAGE未指定時のみVERCEL_ENVを参照。広告試験送信はしない。
5. /、/guide、/faq、robots、sitemap、404、JSON-LD、OGP、予約とLINE、計測除外、PC/スマホの背景・動き・写真を確認。料金・告知の公開日は運用資料と突合し、未解禁の変更が含まれる場合は停止。文言検査だけで公開しない。

## 資産と更新

- public/assets/rec の U87、studio0、usi、sv2_4 は公開Blobと同一SHA-256のJPEG（合計2,240,998 bytes）。元の権利情報を保持し旧URLを維持。表示用は静的版のみ実際のsrcsetからWebPを生成、拡大なし。元画像変更時はURL世代を分けるか配信後に対象URLの更新を確認。
- Reserveの公開レビューを読取専用でビルド時に取得。静的版はISRが動かないため、refresh.yml.example は毎日04:19 JST予定・手動可の案。新しいランナーでNextキャッシュを復元せず、レビュー3件がない、または整合性検査に失敗した場合は配信せず前版を維持。定期実行は遅れる可能性あり。失敗時はActions通知を確認し原因解消後に再実行。
- 本番承認後のみ、最新main・既存CI・DNSと復旧先を照合し、rec専用の配信権限をrec-production環境に限定。初回は経路なしで静的資産を準備し、対象ホストのみ経路設定後、`node delivery/integrity.mjs production --live` で照合。日次更新は手動で正常な再生成・配信を確認してから例を.github/workflowsへ移す。公開後検査が失敗したら自動で戻らないため、公開を止め直前正常版に復帰。必要時のみ事前記録したrecのDNS・経路に戻しTLSと旧配信の内容を確認する。予約側には変更不要。
- 他社へはout一式を配信し、拡張子なしURLと404、キャッシュ及びレビュー再生成を別途維持。共通資料をビルド時に取得しない。
