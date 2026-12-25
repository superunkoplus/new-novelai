# new-novelai

NovelAI 用プロンプト作成ツール。タグは Danbooru 由来のものを収録しています。

## 構成

- `index.html` / `style.css` / `app.js` — 画面と動作
- `data/manifest.js` — タブ（グループ）とセクション（カテゴリ）の目次
- `data/cat_00.js` 〜 `data/cat_49.js` — カテゴリごとのタグデータ（開いたセクションだけ読み込まれます）

## タグの直し方

1. 直したいカテゴリの `data/cat_XX.js` を編集します（1行が1タグです）。
   - 通常タグ: `["eng_tag", "日本語ラベル"]`
   - 色を選ぶ服装系: `["@clothing", "base_tag", "ラベル"]`
   - 選択肢グループ: `["@group", "ラベル", [["eng_tag", "ラベル"], ...]]`（末尾に `"exclusive"` を付けると排他選択）
   - 人数: `["@number", "girls", "girl", "女の子の人数", "女性"]`
2. `data/manifest.js` の `version` を変えます（例: `20261226a` → `20261226b`）。
   これでブラウザのキャッシュに古いデータが残らず、新しい版が読み込まれます。
3. `app.js` / `style.css` / `data/manifest.js` を直したときは、`index.html` 内の `?v=` も合わせて変えてください。

カテゴリを増減・並べ替えするときは、`data/manifest.js` の目次と `data/cat_XX.js` の
`window.NAI_CAT[番号]` を対応させてください（番号は目次での通し順です）。
