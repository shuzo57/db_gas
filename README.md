# db_gas

Honda 向けの地図ダッシュボード（Apps Script + HTML）。GeoJSON は `prefectures.html` に「べた張り」、店舗はスプレッドシートから読み込み、Leaflet で表示します。

## 必要なファイル
- `Index.html`: 画面本体（Leaflet、ブランドフィルタ、UI）。
- `Code.gs`: Webアプリのエントリ（`doGet`）とデータ取得（`getStores`, `getPrefecturesGeoJSON`）。
- `prefectures.html`: 都道府県などの GeoJSON をそのまま貼り付けるファイル（純粋な JSON だけを貼る）。
- スプレッドシート: `stores` と `population` の2シートを用意。
- スプレッドシート: `stores` シートに店舗一覧を貼り付け。

## セットアップ（初心者向け）
1) スプレッドシート準備
- 新規シートを作成し、シート名を `stores` に変更。
- 1行目にヘッダを入力: `name, lat, lng, brand, address, url`
- CSV（`store.csv`）の内容を2行目以降に貼り付け。

- 同じブックに `population` シートを作成。
- 1行目ヘッダ例: `name, population`（許容: `pref_name`/`prefecture`, `pop`/`value`）。
- 2行目以降に人口データを貼り付け（数値はカンマなし推奨）。

2) スクリプト（Apps Script）
- スプレッドシートの拡張機能 > Apps Script を開く（コンテナバインド推奨）。
- エディタで以下のファイルを作成: `Index.html`, `Code.gs`, `prefectures.html`。
- `prefectures.html` を開き、GeoJSON（`data/prefectures.geojson` の中身など）をそのまま貼り付けて保存。
  - 先頭は `{` で始まり、最後は `}` で終わる「JSON本文のみ」。タグや `<script>` は不要。

3) ストア参照設定
- 本リポジトリは ID 固定で設定済みです:
  - `Code.gs` 冒頭の `STORE_SHEET_ID` に以下を設定済み:
    `1_bHkhRAlwdKTHnsTuufPTrxBGaid_9IgIbyE8B9gcQ0`
- 変更したい場合:
  - `Code.gs` の `STORE_SHEET_ID` を置き換えるか、スクリプトプロパティ `STORE_SHEET_ID` を設定すると、そちらが優先されます。

4) 表示の確認（デバッグ）
- 画面右上のバッジに、Stores/Geo/Population の読み込み状況が表示されます。
- 「デバッグ表示」をクリックすると、`google.script.run` の有無、ストア件数、先頭3件の例が表示されます。
- ピンが表示されない場合は、
  - Web アプリとして実行しているか（ローカルHTMLはダミーデータ）。
  - `stores` シートの緯度経度が数値か、ヘッダ名が合っているか。
  - 「表示範囲のみピン描画」のチェックを外し、地図全体に出るか。

4) デプロイと確認
- メニュー「デプロイ」>「新しいデプロイ」>「種類：ウェブアプリ」。
- アクセス権を「全員」または適切な範囲に設定してデプロイ。
- 表示された URL を開く。
  - 地図が表示され、GeoJSON が塗りつぶされ、`stores` のピンが見えます。

## 操作とヒント
- ブランド（Honda/A/B/C）のチェックでピンを絞り込み。
- 人口の濃淡: `population` シートの `name` と GeoJSON のプロパティ（`name`/`pref_name`/`prefecture` など）が一致している必要があります。
- 動作軽量化: Canvas レンダリング、表示範囲のみピン描画（切替可）、ズーム時更新をデバウンス。
- GeoJSON が大きい場合は、事前に minify（空白除去）して `prefectures.html` に貼ってください。
