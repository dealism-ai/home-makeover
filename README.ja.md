# Home Makeover 住まいの模様替えアドバイザー

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md)

インテリアコーディネーターのように相談に乗る Claude Code プラグインです。部屋や部屋の一角、家具、参考にしたい写真を送ると、合うかどうかと具体的な進め方を答えます。あなたの部屋の写真をもとにしたイメージ図、実際に買える商品のリンク、平面図と立面図、作業手順、費用と期間まで出します。

## プレビュー

<table>
<tr>
<td width="50%"><img src="screenshots/ja/hero.jpg" alt=""><br><sub>レポート：アフターの画像の商品ごとに価格タグ</sub></td>
<td width="50%"><img src="screenshots/ja/card.jpg" alt=""><br><sub>タグをタップ：価格・サイズ・商品リンク</sub></td>
</tr>
<tr>
<td colspan="2"><img src="screenshots/ja/step.jpg" alt=""><br><sub>各手順に使う商品、頼める業者、業者向けの寸法図</sub></td>
</tr>
</table>

## インストール

```bash
claude plugin marketplace add dealism-ai/home-makeover
claude plugin install home-makeover@home-makeover
```

Claude Code で `/plugin` と入力し、マーケットプレイス `dealism-ai/home-makeover` を追加してインストールすることもできます。

更新：`claude plugin update home-makeover@home-makeover`

## 画像生成のキー

使っている環境に画像編集の機能がある場合（ChatGPT、Gemini、画像ツール付きの Codex）は、それを使うのでキーは不要です。Claude は画像を生成できないため、Claude で使うときは、あなたが用意する画像生成サービスでイメージ図を作り、料金はあなたのアカウントにかかります。次のどれか一つを設定してください。

| サービス | 環境変数 |
|---|---|
| OpenRouter（おすすめ） | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| OpenAI 互換のサービス | `HOME_MAKEOVER_IMAGE_BASE_URL` · `HOME_MAKEOVER_IMAGE_KEY` · `HOME_MAKEOVER_IMAGE_MODEL` |

`~/.zshrc` に書く（`export OPENROUTER_API_KEY=...`）か、`~/.config/home-makeover/keys.env` に1行ずつ `名前=値` の形で書きます。キーがなくても使えます。その場合は画像の作り方を最初に確認するか、文章のプランと寸法図だけを出します。

## 使い方

写真を送って、やりたいことを書くだけです。コマンドも使えます。

| コマンド | 用途 |
|---|---|
| `/home-makeover:makeover` | 部屋や一角の模様替え |
| `/home-makeover:whole-home` | 家全体の模様替え |
| `/home-makeover:will-it-fit` | この家具がうちに合うか |
| `/home-makeover:try-in-room` | 商品リンクを貼ると、それぞれを自分の部屋に置いたイメージを作り、切り替えて比べられます。タップで価格を表示 |
| `/home-makeover:plan-doc` | 決まったプランを、その通りに進められるプラン書にまとめる |

一度に全部ではなく、一歩ずつ進めます。まず判断とイメージ図を1枚出し、そのあと買うもの・サイズ・やり方のどれを見るかを選んでもらい、最後にレポートにまとめます。中身は3つだけです。アフターの大きな画像（商品ごとのタグをタップで価格とリンク、左下の小さなカードでビフォーに切り替え、複数プランも切り替えて比較）、手順（各手順で使う商品、頼める業者、寸法入りの図。そのまま業者に送れます）、そして折りたたんだ買い物リスト。

## 言語と地域

回答・寸法図・プラン書は、あなたの言語と現地の単位で作ります。日本語、英語、中国語（簡体字・繁体字）、韓国語、スペイン語、フランス語、ドイツ語に対応しています。お店は地域ごとにおすすめし、日本、アメリカ、韓国、台湾、中国本土はよく使われるお店をまとめてあります。賃貸の場合は原状回復できる方法で提案します。

## そのほかの使い方

- **ChatGPT**：[`dist/home-makeover-codex-skill.zip`](dist/home-makeover-codex-skill.zip) をダウンロードし、Skills → 追加 → コンピューターからアップロード（利用できるかはプランとワークスペースの設定によります）。イメージ図は ChatGPT 自身が作ります。
- **claude.ai**：[`dist/home-makeover.skill`](dist/home-makeover.skill) をダウンロードし、設定 → Skills からアップロードします。
- **Codex**：`codex plugin marketplace add dealism-ai/home-makeover`, `codex plugin add home-makeover@home-makeover-codex` を実行します。
- **ほかのエージェント**：`plugins/home-makeover/skills/home-makeover/` フォルダをそのエージェントの skills ディレクトリに入れます。

## Codex 1.8.5 / ChatGPT Skill

[Codex installation guide](plugins/home-makeover-codex/README.md) · [Plugin ZIP](dist/home-makeover-codex.zip) · [Skill ZIP](dist/home-makeover-codex-skill.zip)

Codex: **1.8.5**. Claude: **1.8.3**.
