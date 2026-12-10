# Home Makeover 居家改造顧問

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

[DecorMake](https://aidecormake.com) 推出的免費居家改造技能，支援 **Claude**（Claude Code、Claude 網頁版和桌面版）、**Codex** 和 **ChatGPT**。傳一張房間、角落、家具或靈感圖的照片，它會像室內設計顧問一樣告訴你適不適合、具體怎麼做：用你自己房間改出來的效果圖、真實購買連結、平面圖和立面圖、做法、花費和工期。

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

| 在哪裡用 | 怎麼裝 | 版本 |
|---|---|---|
| [Claude Code](#claude-code) | 兩行指令 | 1.8.3 |
| [Claude 網頁版和桌面版](#claude-網頁版和桌面版) | 把這個儲存庫加為外掛市集，或上傳檔案 | 1.8.3 |
| [Codex](#codex) | 兩行指令 | 1.8.5 |
| [ChatGPT](#chatgpt) | 在 Skills 上傳 ZIP | 1.8.5 |
| [其他 agent](#其他-agent) | 複製一個資料夾 | 1.8.3 |

### Claude Code

```bash
claude plugin marketplace add dealism-ai/home-makeover
claude plugin install home-makeover@home-makeover
```

也可以在 Claude Code 裡輸入 `/plugin`，加入 marketplace `dealism-ai/home-makeover` 後安裝。

更新：`claude plugin update home-makeover@home-makeover`。想自動更新：輸入 `/plugin`，進 **Marketplaces**，選 `home-makeover`，開啟自動更新。

### Claude 網頁版和桌面版

- **從這個儲存庫加入**：開啟 **Customize → Plugins → Add → Add marketplace**（自訂 → 外掛 → 新增 → 新增外掛市集），填入 `dealism-ai/home-makeover`，再加入 Home Makeover。在這裡加入的外掛也會同步到 Claude Code。
- **或上傳檔案**：下載 [`dist/home-makeover.skill`](dist/home-makeover.skill)，在 **Settings → Skills**（設定 → 技能）上傳。上傳的檔案不會自動更新，更新時重新上傳新檔案。

Claude 本身不能產生圖片，出效果圖需要你自己的[出圖金鑰](#出圖金鑰只有-claude-需要)。

### Codex

```bash
codex plugin marketplace add dealism-ai/home-makeover
codex plugin add home-makeover@home-makeover-codex
```

已經裝過的，這樣更新：

```bash
codex plugin marketplace upgrade home-makeover-codex
codex plugin add home-makeover@home-makeover-codex
```

之前用本機測試資料夾裝過的，先重新加入上面的 GitHub marketplace。更新後開一個新對話。在 Codex 輸入 `$home-makeover`，上傳房間照片並說明預算。也可以下載 [Codex 外掛包](dist/home-makeover-codex.zip)。詳細說明見 [Codex 使用說明](plugins/home-makeover-codex/README.md)。

### ChatGPT

下載 [`dist/home-makeover-codex-skill.zip`](dist/home-makeover-codex-skill.zip)，在 **Skills → 新增 → 從電腦上傳**（能否上傳取決於你的方案和工作區設定）。開一個新對話，開頭寫「用 home-makeover skill」。ChatGPT 自己能出效果圖，不需要金鑰。上傳的檔案不會自動更新，更新時重新上傳新的 ZIP。

這是 GitHub 下載，不是 OpenAI 外掛目錄裡的上架版本。

### 其他 agent

把 `plugins/home-makeover/skills/home-makeover/` 資料夾放進它的 skills 目錄。

## 怎麼用

直接傳照片、說你想怎麼改就好。在 Claude Code 裡也可以用指令：

| 指令 | 用途 |
|---|---|
| `/home-makeover:makeover` | 改造一個房間或角落 |
| `/home-makeover:whole-home` | 全室改造 |
| `/home-makeover:will-it-fit` | 這件家具放我家適不適合 |
| `/home-makeover:try-in-room` | 貼商品連結，看每件放進你家的樣子，切換比較，點商品看價格 |
| `/home-makeover:plan-doc` | 把確定的方案整理成可以照著做的方案書 |

它一步一步來：先給判斷和一張用你自己照片改出來的效果圖；接著你選下一步看什麼：買什麼、尺寸和配置、怎麼做，或直接出完整報告。報告分三塊：改造後的大圖，每件商品上浮著價格標籤（點開看價格和連結），左下角一張「改造前」小卡片；做法步驟，每步帶用到的商品、可以找的師傅和能傳給安裝師傅的尺寸圖；完整清單，預設收合。

## 出圖金鑰（只有 Claude 需要）

如果你用的環境本身就能改圖（ChatGPT、Gemini，或帶圖像工具的 Codex），會直接用它出圖，不需要金鑰。Claude 本身不能產生圖片，所以在 Claude 裡使用時，效果圖要用你自己的出圖服務，費用由你自己的帳戶支付。以下任選一個：

| 服務 | 環境變數 |
|---|---|
| OpenRouter（推薦） | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| 任何相容 OpenAI 介面的服務 | `HOME_MAKEOVER_IMAGE_BASE_URL` · `HOME_MAKEOVER_IMAGE_KEY` · `HOME_MAKEOVER_IMAGE_MODEL` |

寫進 `~/.zshrc`（`export OPENROUTER_API_KEY=...`），或寫進 `~/.config/home-makeover/keys.env`（每行 `名稱=值`）。沒有金鑰也能用：它會先問你想用什麼方式出圖，也可以只提供文字方案和尺寸圖。

## 語言和地區

回答、尺寸圖和方案書都用你的語言和當地單位：簡體中文、繁體中文、英文、日文、韓文、西班牙文、法文、德文。依地區推薦當地商店，中國大陸、美國、日本、韓國、台灣有專門整理的商店清單；台灣尺寸會用公分並附上台尺。

## 版本

| 版本包 | 資料夾 | 版本 | 說明 |
|---|---|---|---|
| Claude（Claude Code、Claude 網頁版和桌面版、其他 agent） | [`plugins/home-makeover`](plugins/home-makeover) | 1.8.3 | 原版 |
| Codex 和 ChatGPT | [`plugins/home-makeover-codex`](plugins/home-makeover-codex) | 1.8.5 | 以 1.8.3 為基礎，加入 Codex 的提問工具，並且一直保留「產生完整報告」選項 |

## 隱私和授權

Home Makeover 在你使用的 AI 助理裡執行，沒有自己的伺服器，不會把任何東西傳給 DecorMake：照片由你的 AI 助理處理；只有你自己設定了出圖服務，才會傳給那家服務。商品連結指向第三方商店。隱私權政策：https://aidecormake.com/privacy · 使用條款：https://aidecormake.com/terms · 意見回饋：[GitHub issues](https://github.com/dealism-ai/home-makeover/issues)

Copyright © 2026 Dealism PTE. LTD. 保留所有權利，見 [LICENSE](plugins/home-makeover/LICENSE)。
