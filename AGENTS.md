# Repository Guidelines

## プロジェクト構成とモジュール
- `Code.gs`: Google Apps Script 本体（サーバー側ロジック、HTML Service ハンドラ）。
- `Index.html`: Apps Script でレンダリングされるクライアント UI テンプレート。
- `data/`: アプリで使用する静的データ（`population.csv`、`honda_uselect_store.csv`、`prefectures.geojson`）。ファイル名は安定維持し、上書きより版追加を推奨。

## ビルド・テスト・開発コマンド
- ローカル簡易プレビュー（純HTMLのみ）: macOS `open Index.html` / Linux `xdg-open Index.html` / Windows はダブルクリック。注: Apps Script テンプレートはローカルでは動作しません。
- 任意: clasp を使った Apps Script 運用
  - インストール: `npm i -g @google/clasp`
  - ログイン: `clasp login`
  - 作成/リンク（初回）: `clasp create --type webapp --title db_gas` または `.clasp.json` を用意し `clasp push`
  - 反映: `clasp push`
  - エディタを開く: `clasp open`
  - デプロイ: `clasp deploy --description "vX"`

## コーディング規約・命名
- インデント: 2スペース、UTF‑8、改行は Unix 推奨。
- JavaScript(Apps Script): 変数/関数は camelCase、定数は `UPPER_CASE`、クラスは PascalCase。公開関数には簡潔な JSDoc。
- HTML: タグ/属性は小文字、ID は `kebab-case`。インラインスクリプトは最小化し、ロジックは可能な限り `Code.gs` へ。
- データ: CSV は UTF‑8 + ヘッダー必須、GeoJSON は RFC 7946 準拠。

## テスト指針
- ユニットテストは未設定。以下の手動QAを優先:
  - Web アプリとして `Index.html` を表示し、地図/テーブルが読み込まれることを確認。
  - CSV のヘッダーと行数を事前検証。
  - `Logger.log` とブラウザ DevTools コンソールでエラー確認。
- 可能なら `Code.gs` に純粋関数を切り出し、軽量な検証を追加。

## コミット・PR ガイドライン
- コミットは Conventional Commits を推奨: 例 `feat: add population layer`、`fix: handle CSV BOM`。
- PR には目的、関連Issue、UI変更のスクリーンショット/動画、データ更新内容（対象ファイル・出典・日付）を記載。

## セキュリティと設定の注意
- 秘密情報/トークンはコミットしない。実行時設定は Apps Script Properties を使用。
- ユーザー入力やCSVは検証・サニタイズする。
- 大きなアセットは外部ホスティングや分割読み込みを検討し、スクリプトサイズを抑制。
