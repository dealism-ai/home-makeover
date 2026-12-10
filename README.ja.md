# Home Makeover 模様替えアドバイザー

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md)

[DecorMake](https://aidecormake.com) の無料インテリアスキルです。**Claude**（Claude Code、Claude のウェブ版・デスクトップ版）、**Codex**、**ChatGPT** で使えます。部屋や一角、家具、参考画像の写真を送ると、インテリアコーディネーターのように、合うかどうかと具体的な進め方を教えてくれます。自分の部屋をもとにしたイメージ図、実際に買える商品リンク、平面図と立面図、手順、費用、期間まで出します。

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

| 使う場所 | インストール方法 | バージョン |
|---|---|---|
| [Claude Code](#claude-code) | コマンド 2 行 | 1.8.3 |
| [Claude のウェブ版・デスクトップ版](#claude-のウェブ版デスクトップ版) | このリポジトリをプラグインマーケットプレイスとして追加、またはファイルをアップロード | 1.8.3 |
| [Codex](#codex) | コマンド 2 行 | 1.8.5 |
| [ChatGPT](#chatgpt) | Skills に ZIP をアップロード | 1.8.5 |
| [ほかのエージェント](#ほかのエージェント) | フォルダをコピー | 1.8.3 |

### Claude Code

```bash
claude plugin marketplace add dealism-ai/home-makeover
claude plugin install home-makeover@home-makeover
```

Claude Code で `/plugin` を開き、マーケットプレイス `dealism-ai/home-makeover` を追加してからインストールすることもできます。

更新：`claude plugin update home-makeover@home-makeover`。自動更新したい場合は `/plugin` → **Marketplaces** → `home-makeover` を選び、自動更新をオンにします。

### Claude のウェブ版・デスクトップ版

- **このリポジトリから追加**：**Customize → Plugins → Add → Add marketplace** を開いて `dealism-ai/home-makeover` を入力し、Home Makeover を追加します。ここで追加したプラグインは Claude Code にも同期されます。
- **ファイルをアップロード**：[`dist/home-makeover.skill`](dist/home-makeover.skill) をダウンロードし、**Settings → Skills** でアップロードします。アップロードしたファイルは自動では更新されないので、更新時は新しいファイルをアップロードし直してください。

Claude は画像を生成できないため、イメージ図には自分の[画像生成キー](#画像生成のキーclaude-のみ)が必要です。

### Codex

```bash
codex plugin marketplace add dealism-ai/home-makeover
codex plugin add home-makeover@home-makeover-codex
```

インストール済みの場合の更新：

```bash
codex plugin marketplace upgrade home-makeover-codex
codex plugin add home-makeover@home-makeover-codex
```

以前ローカルのテスト用フォルダから入れた場合は、先に上の GitHub マーケットプレイスを追加し直してください。更新後は新しい会話を始めます。Codex で `$home-makeover` と入力し、部屋の写真をアップロードして予算を伝えます。[Codex プラグイン ZIP](dist/home-makeover-codex.zip) もダウンロードできます。詳しくは [Codex ガイド](plugins/home-makeover-codex/README.md) を参照してください。

### ChatGPT

[`dist/home-makeover-codex-skill.zip`](dist/home-makeover-codex-skill.zip) をダウンロードし、**Skills → 追加 → コンピュータからアップロード** でアップロードします（使えるかどうかはプランやワークスペースの設定によります）。新しいチャットを開き、最初に「home-makeover スキルを使って」と書いてください。ChatGPT は自分でイメージ図を作れるので、キーは不要です。アップロードしたファイルは自動では更新されないので、更新時は新しい ZIP をアップロードし直してください。

これは GitHub からのダウンロードで、OpenAI のプラグインディレクトリに掲載されたものではありません。

### ほかのエージェント

`plugins/home-makeover/skills/home-makeover/` フォルダを、そのエージェントの skills ディレクトリに入れます。

## 使い方

写真を送って、どうしたいかを書くだけです。Claude Code ではコマンドも使えます：

| コマンド | 用途 |
|---|---|
| `/home-makeover:makeover` | 部屋や一角の模様替え |
| `/home-makeover:whole-home` | 家全体の模様替え |
| `/home-makeover:will-it-fit` | この家具がうちに合うか |
| `/home-makeover:try-in-room` | 商品リンクを貼ると、それぞれを自分の部屋に置いたイメージを作り、切り替えて比べられます。タップで価格を表示 |
| `/home-makeover:plan-doc` | 決まったプランを、その通りに進められるプラン書にまとめる |

一歩ずつ進みます。まず診断と、自分の写真をもとにしたイメージ図を 1 枚。次に、買うもの、サイズとレイアウト、進め方、または完全なレポートのどれを見るかを選びます。レポートは 3 つに分かれています。アフターの大きな画像（商品ごとに価格タグ、タップで価格とリンク）と左下の「ビフォー」の小さなカード、手順（使う商品、頼める業者、業者に送れる寸法図つき）、折りたたまれた全リストです。

## 画像生成のキー（Claude のみ）

使っている環境に画像編集の機能がある場合（ChatGPT、Gemini、画像ツール付きの Codex）は、それを使うのでキーは不要です。Claude は画像を生成できないため、Claude で使うときは、あなたが用意する画像生成サービスでイメージ図を作り、料金はあなたのアカウントにかかります。次のどれか一つを設定してください。

| サービス | 環境変数 |
|---|---|
| OpenRouter（おすすめ） | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| OpenAI 互換のサービス | `HOME_MAKEOVER_IMAGE_BASE_URL` · `HOME_MAKEOVER_IMAGE_KEY` · `HOME_MAKEOVER_IMAGE_MODEL` |

`~/.zshrc` に書く（`export OPENROUTER_API_KEY=...`）か、`~/.config/home-makeover/keys.env` に 1 行ずつ `名前=値` の形で書きます。キーがなくても使えます。その場合は画像の作り方を最初に確認するか、文章のプランと寸法図だけを出します。

## 言語と地域

返答、図面、プラン書はあなたの言語と現地の単位で作ります：簡体字中国語、繁体字中国語、英語、日本語、韓国語、スペイン語、フランス語、ドイツ語。お店は地域に合わせて提案し、中国本土・アメリカ・日本・韓国・台湾は専用の店舗リストがあります。

## バージョン

| パッケージ | フォルダ | バージョン | 説明 |
|---|---|---|---|
| Claude（Claude Code、Claude のウェブ版・デスクトップ版、ほかのエージェント） | [`plugins/home-makeover`](plugins/home-makeover) | 1.8.3 | オリジナル版 |
| Codex と ChatGPT | [`plugins/home-makeover-codex`](plugins/home-makeover-codex) | 1.8.5 | 1.8.3 をもとに、Codex の質問ツールに対応し、「完全なレポートを作る」の選択肢を常に表示 |

## プライバシーとライセンス

Home Makeover は使っている AI アシスタントの中で動き、専用のサーバーを持たず、DecorMake には何も送りません。写真は AI アシスタントが処理し、自分で画像生成サービスを設定した場合にのみそのサービスに送られます。商品リンクは外部のお店につながります。プライバシーポリシー：https://aidecormake.com/privacy · 利用規約：https://aidecormake.com/terms · お問い合わせ：[GitHub issues](https://github.com/dealism-ai/home-makeover/issues)

Copyright © 2026 Dealism PTE. LTD. All rights reserved. [LICENSE](plugins/home-makeover/LICENSE) を参照してください。
