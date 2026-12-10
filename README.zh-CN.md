# Home Makeover 家居改造顾问

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

一个像室内设计顾问一样工作的 Claude Code 插件。发一张房间、角落、家具或灵感图的照片，它会告诉你合不合适、具体怎么做：基于你自己房间的效果图、真实购买链接、平面图和立面图、做法、花费和工期。

## 效果预览

<table>
<tr>
<td width="50%"><img src="screenshots/zh-CN/hero.jpg" alt=""><br><sub>放进我家看看：两款沙发切换对比，商品上带价格标签</sub></td>
<td width="50%"><img src="screenshots/zh-CN/card.jpg" alt=""><br><sub>点沙发：价格、尺寸和商品链接</sub></td>
</tr>
<tr>
<td colspan="2"><img src="screenshots/zh-CN/step.jpg" alt=""><br><sub>每一步带用到的商品、可以找的师傅和给安装师傅的尺寸图</sub></td>
</tr>
</table>

## 安装

```bash
claude plugin marketplace add dealism-ai/home-makeover
claude plugin install home-makeover@home-makeover
```

也可以在 Claude Code 里输入 `/plugin`，添加 marketplace `dealism-ai/home-makeover` 后安装。

更新：`claude plugin update home-makeover@home-makeover`

## Codex 1.8.5 / ChatGPT 技能下载

```bash
codex plugin marketplace add dealism-ai/home-makeover
codex plugin add home-makeover@home-makeover-codex
```

已通过 Git marketplace 安装的用户先刷新，再安装当前版本。此前使用本地测试目录的用户，先重新添加上面的 GitHub marketplace：

```bash
codex plugin marketplace upgrade home-makeover-codex
codex plugin add home-makeover@home-makeover-codex
```

下载 [Codex 插件包](dist/home-makeover-codex.zip) 或 [独立 Skill 包](dist/home-makeover-codex-skill.zip)。详细要求和测试步骤见 [Codex 使用说明](plugins/home-makeover-codex/README.md)。在 Codex 中输入 `$home-makeover`，上传房间照片并说明预算。提问优先使用当前宿主可用的交互工具；不支持时显示完整编号选项，交付报告前保留“生成完整报告”入口。

Codex 版为 **1.8.5**，上架元数据为英文；Claude 原版仍在原目录，保持 **1.8.3**。GitHub 下载不等于 OpenAI 官方目录上架，本版本尚未获得该目录审核通过。

## 出图 key

如果你用的环境自带改图能力（ChatGPT、Gemini，或者带图像工具的 Codex），会直接用它出图，不需要 key。Claude 本身不能生成图片，所以在 Claude 里用时，效果图要用你自己的出图服务，费用走你自己的账户。以下任选一个：

| 服务 | 环境变量 |
|---|---|
| OpenRouter（推荐） | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| 任何兼容 OpenAI 接口的服务 | `HOME_MAKEOVER_IMAGE_BASE_URL` · `HOME_MAKEOVER_IMAGE_KEY` · `HOME_MAKEOVER_IMAGE_MODEL` |

写进 `~/.zshrc`（`export OPENROUTER_API_KEY=...`），或者写进 `~/.config/home-makeover/keys.env`（每行 `名字=值`）。没有 key 也能用：插件会先问你想用什么方式出图，也可以只给文字方案和尺寸图。

## 怎么用

直接发照片说需求就行，也可以用命令：

| 命令 | 用途 |
|---|---|
| `/home-makeover:makeover` | 改造一个房间或角落 |
| `/home-makeover:whole-home` | 整屋改造 |
| `/home-makeover:will-it-fit` | 这件家具放我家合不合适 |
| `/home-makeover:try-in-room` | 贴商品链接，看每件放进你家的样子，切换对比，点商品看价格 |
| `/home-makeover:plan-doc` | 把定下的方案整理成能照着做的方案书 |

它会一步一步来：先给判断和一张效果图，你再决定要不要看买什么、尺寸、怎么做，最后汇总成一份报告，只有三块：改造后的大图上每件商品都浮着标签，点开看价格和链接，左下角小卡片切回原图，几个方案可以切换对比；一步一步怎么做，每一步带用到的商品、可以找的师傅和标好尺寸的示意图（可以直接发给上门安装的人）；折叠起来的全部清单。

## 语言和地区

回答、尺寸图和方案书都用你的语言和当地单位，支持简体中文、繁体中文、英语、日语、韩语、西班牙语、法语、德语。购物平台按地区推荐，已整理中国大陆、美国、日本、韩国、台湾的常用平台。

## 其他用法

- **ChatGPT**：下载 [`dist/home-makeover-codex-skill.zip`](dist/home-makeover-codex-skill.zip)，在 Skills → 添加 → 从电脑上传（能否上传取决于你的套餐和工作区设置）。效果图使用当前会话实际可用的图像工具。
- **claude.ai**：下载 [`dist/home-makeover.skill`](dist/home-makeover.skill)，在设置 → Skills 里上传。
- **Codex**：运行 `codex plugin marketplace add dealism-ai/home-makeover`, `codex plugin add home-makeover@home-makeover-codex`。
- **其他 agent**：把 `plugins/home-makeover/skills/home-makeover/` 文件夹放进它的 skills 目录。
