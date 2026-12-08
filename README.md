# DecorMake 家居改造顾问 · Home Makeover Advisor

A Claude Code plugin that works like an interior design consultant. Send a photo of a room, a corner, a piece of furniture or an inspiration picture. It tells you whether the idea works and how to do it: a render of your own room, real shopping links, floor plans and elevations, steps, cost and time.

一个像室内设计顾问一样工作的 Claude Code 插件。发一张房间、角落、家具或灵感图的照片，它会告诉你合不合适、具体怎么做：基于你自己房间的效果图、真实购买链接、平面图和立面图、做法、花费和工期。

## 安装 · Install

```bash
claude plugin marketplace add dealism-ai/dealism-ai-decormake-plugin
claude plugin install decormake@decormake
```

或者在 Claude Code 里输入 `/plugin`，添加 marketplace `dealism-ai/dealism-ai-decormake-plugin` 后安装。
Or run `/plugin` inside Claude Code and add the marketplace `dealism-ai/dealism-ai-decormake-plugin`.

更新 · Update：`claude plugin update decormake@decormake`

## 出图 key · Image key

Claude 本身不能生成图片。效果图用你自己的出图服务，费用走你自己的账户。以下任选一个：
Claude can't generate images itself. Renders use your own image service and your own account. Pick one:

| 服务 Service | 环境变量 Env var |
|---|---|
| OpenRouter (recommended) | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| 任何 OpenAI 兼容服务 Any OpenAI-compatible service | `DECORMAKE_IMAGE_BASE_URL` · `DECORMAKE_IMAGE_KEY` · `DECORMAKE_IMAGE_MODEL` |

写进 `~/.zshrc`（`export OPENROUTER_API_KEY=...`），或者写进 `~/.config/decormake/keys.env`（每行 `NAME=VALUE`）。没有 key 也能用：插件会先问你用什么方式出图，也可以只给文字方案和尺寸图。
Put it in `~/.zshrc` or in `~/.config/decormake/keys.env` (one `NAME=VALUE` per line). Without a key the plugin still works: it asks how you'd like to make images, or gives the plan and drawings without a render.

## 怎么用 · Usage

直接发照片说需求就行，也可以用命令：
Just send a photo and say what you want, or use a command:

| 命令 Command | 用途 Purpose |
|---|---|
| `/decormake:makeover` | 改造一个房间或角落 · Make over a room or corner |
| `/decormake:whole-home` | 整屋改造 · Whole-home makeover |
| `/decormake:will-it-fit` | 这件家具放我家合不合适 · Will this furniture fit |
| `/decormake:plan-doc` | 把定下的方案整理成方案书 · Turn the plan into a document |

它会一步一步来：先给判断和一张效果图，你再决定要不要看买什么、尺寸、怎么做，最后汇总成一份报告。选"买什么"时会生成一个"点图买同款"网页：点效果图上的东西，就能看到商品卡片和链接。
It goes step by step: a verdict and one render first, then shopping, sizes or how-to as you ask, and finally a report. Choosing shopping also produces a "Shop the look" page: click an item in the render to see its card and link.

## 语言和地区 · Languages and regions

回答、尺寸图和方案书用你的语言和当地单位：中文（简体 / 繁體）、English、日本語、한국어、Español、Français、Deutsch。购物平台按地区推荐，已整理中国大陆、美国、日本、韩国、台湾的常用平台。
Replies, drawings and documents follow your language and local units. Store suggestions are localized; mainland China, the US, Japan, Korea and Taiwan have curated store lists.

## 其他用法 · Other ways to use it

- **claude.ai**：下载仓库里的 [`dist/decormake.skill`](dist/decormake.skill)，在设置里的 Skills 上传。Download `decormake.skill` and upload it under Settings → Skills.
- **Codex / 其他 agent**：把 `plugins/decormake/skills/decormake/` 文件夹放进它的 skills 目录。Copy that folder into the agent's skills directory.
