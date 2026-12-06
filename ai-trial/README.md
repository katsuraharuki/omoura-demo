# おもウラ｜Gemma 4 限定試用の接続準備
- GitHub Pages の既存鑑定、鑑定ノート、端末内完結の見本会話はそのまま。
- 試用ページは pocket/ai-preview.html。接続設定が無い初期状態は送信不可。Worker は別サービス。
- 7人の性格と直近4往復をCloudflare Workers AIに渡す。運勢計算、生年月日、鑑定ノートとは分離。失敗時は定型文で代用せずエラー表示。認証失敗・期限切れ・危機を示す文は推論に送らない。
- Workerは招待コード、終了時刻、全体24件の上限つき。一つのコードを運営で管理し、一般公開には使わない。

## テスト
node --test ai-trial/worker.test.mjs

## 有効化（設置前にFreeプランと適用条件を確認）
1. 実際の試験終了日時を wrangler.toml に記録し、Freeプランの対象アカウントに別Workerとして設置。招待コードは Cloudflare のシークレット TRIAL_CODE として登録（GitHub・URL・ログに書かない）。
2. 架空の相談だけで、拒否・上限・7人の話し分け・速度・安全な案内を検証。
3. 接続先が確認できたら pocket/ai-preview-config.js の設定と pocket/ai-preview.html の CSP の connect-src に、そのWorkerのHTTPSオリジンだけを設定。一般の鑑定や見本チャットは置き換えない。
