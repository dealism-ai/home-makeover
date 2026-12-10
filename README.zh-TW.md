# Home Makeover 居家改造顧問

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

一個像室內設計顧問一樣工作的 Claude Code 外掛。傳一張房間、角落、家具或靈感圖的照片，它會告訴你適不適合、具體怎麼做：以你自己房間為基礎的效果圖、真實購買連結、平面圖和立面圖、做法、花費和工期。

## 效果預覽

<table>
<tr>
<td width="50%"><img src="screenshots/zh-TW/hero.jpg" alt=""><br><sub>改造報告：改造後的圖上每件商品都有價格標籤</sub></td>
<td width="50%"><img src="screenshots/zh-TW/card.jpg" alt=""><br><sub>點標籤：價格、尺寸和商品連結</sub></td>
</tr>
<tr>
<td colspan="2"><img src="screenshots/zh-TW/step.jpg" alt=""><br><sub>每一步都帶用到的商品、可以找的師傅和給安裝師傅的尺寸圖</sub></td>
</tr>
</table>

## 安裝

```bash
claude plugin marketplace add dealism-ai/home-makeover
claude plugin install home-makeover@home-makeover
```

也可以在 Claude Code 裡輸入 `/plugin`，新增 marketplace `dealism-ai/home-makeover` 後安裝。

更新：`claude plugin update home-makeover@home-makeover`

## 出圖金鑰

如果你用的環境本身就能改圖（ChatGPT、Gemini，或帶圖像工具的 Codex），會直接用它出圖，不需要金鑰。Claude 本身不能產生圖片，所以在 Claude 裡使用時，效果圖要用你自己的出圖服務，費用由你自己的帳戶支付。以下任選一個：

| 服務 | 環境變數 |
|---|---|
| OpenRouter（推薦） | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| 任何相容 OpenAI 介面的服務 | `HOME_MAKEOVER_IMAGE_BASE_URL` · `HOME_MAKEOVER_IMAGE_KEY` · `HOME_MAKEOVER_IMAGE_MODEL` |

寫進 `~/.zshrc`（`export OPENROUTER_API_KEY=...`），或寫進 `~/.config/home-makeover/keys.env`（每行 `名稱=值`）。沒有金鑰也能用：外掛會先問你想用什麼方式出圖，也可以只提供文字方案和尺寸圖。

## 怎麼用

直接傳照片說需求就好，也可以用指令：

| 指令 | 用途 |
|---|---|
| `/home-makeover:makeover` | 改造一個房間或角落 |
| `/home-makeover:whole-home` | 全室改造 |
| `/home-makeover:will-it-fit` | 這件家具放我家適不適合 |
| `/home-makeover:try-in-room` | 貼商品連結，看每件放進你家的樣子，切換比較，點商品看價格 |
| `/home-makeover:plan-doc` | 把確定的方案整理成可以照著做的方案書 |

它會一步一步來：先給判斷和一張效果圖，你再決定要不要看買什麼、尺寸、怎麼做，最後彙整成一份報告，只有三塊：改造後的大圖上每件商品都浮著標籤，點開看價格和連結，左下角小卡片切回原圖，幾個方案可以切換比較；一步一步怎麼做，每一步帶用到的商品、可以找的師傅和標好尺寸的示意圖（可以直接傳給到府安裝的人）；摺疊起來的全部清單。

## 語言和地區

回答、尺寸圖和方案書都使用你的語言和當地單位，支援繁體中文、簡體中文、英文、日文、韓文、西班牙文、法文、德文。購物平台依地區推薦，已整理台灣、中國大陸、美國、日本、韓國的常用平台；台灣的床墊尺寸用台尺並附公分。

## 其他用法

- **ChatGPT**：下載 [`dist/home-makeover-codex-skill.zip`](dist/home-makeover-codex-skill.zip)，在 Skills → 新增 → 從電腦上傳（能否上傳取決於你的方案和工作區設定）。ChatGPT 自己就能出效果圖。
- **claude.ai**：下載 [`dist/home-makeover.skill`](dist/home-makeover.skill)，在設定 → Skills 裡上傳。
- **Codex**：執行 `codex plugin marketplace add dealism-ai/home-makeover`, `codex plugin add home-makeover@home-makeover-codex`。
- **其他 agent**：把 `plugins/home-makeover/skills/home-makeover/` 資料夾放進它的 skills 目錄。

## Codex 1.8.5 / ChatGPT Skill

[Codex installation guide](plugins/home-makeover-codex/README.md) · [Plugin ZIP](dist/home-makeover-codex.zip) · [Skill ZIP](dist/home-makeover-codex-skill.zip)

Codex: **1.8.5**. Claude: **1.8.3**.
