# Home Makeover 家居改造顾问

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

[DecorMake](https://aidecormake.com) 出品的免费家居改造技能，支持 **Claude**（Claude Code、Claude 网页版和桌面版）、**Codex** 和 **ChatGPT**。发一张房间、角落、家具或灵感图的照片，它会像室内设计顾问一样告诉你合不合适、具体怎么做：基于你自己房间的效果图、真实购买链接、平面图和立面图、做法、花费和工期。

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

| 在哪里用 | 怎么装 | 版本 |
|---|---|---|
| [Claude Code](#claude-code) | 两行命令 | 1.8.5 |
| [Claude 网页版和桌面版](#claude-网页版和桌面版) | 把这个仓库添加为插件市场，或上传文件 | 1.8.5 |
| [Codex](#codex) | 两行命令 | 1.8.5 |
| [ChatGPT](#chatgpt) | 在 Skills 里上传 ZIP | 1.8.5 |
| [其他 agent](#其他-agent) | 复制一个文件夹 | 1.8.5 |

### Claude Code

```bash
claude plugin marketplace add dealism-ai/home-makeover
claude plugin install home-makeover@home-makeover
```

也可以在 Claude Code 里输入 `/plugin`，添加 marketplace `dealism-ai/home-makeover` 后安装。

更新：`claude plugin update home-makeover@home-makeover`。想自动更新：输入 `/plugin`，进 **Marketplaces**，选 `home-makeover`，打开自动更新。

### Claude 网页版和桌面版

- **从这个仓库添加**：打开 **Customize → Plugins → Add → Add marketplace**（自定义 → 插件 → 添加 → 添加插件市场），填 `dealism-ai/home-makeover`，再添加 Home Makeover。在这里添加的插件也会同步到 Claude Code。
- **或者上传文件**：下载 [`dist/home-makeover.skill`](dist/home-makeover.skill)，在 **Settings → Skills**（设置 → 技能）里上传。上传的文件不会自动更新，更新时重新上传新文件。

Claude 本身不能生成图片，出效果图需要你自己的[出图 key](#出图-key只有-claude-需要)。

### Codex

```bash
codex plugin marketplace add dealism-ai/home-makeover
codex plugin add home-makeover@home-makeover-codex
```

已经装过的，这样更新：

```bash
codex plugin marketplace upgrade home-makeover-codex
codex plugin add home-makeover@home-makeover-codex
```

之前用本地测试目录装过的，先重新添加上面的 GitHub marketplace。更新后新开一个对话。在 Codex 里输入 `$home-makeover`，上传房间照片并说明预算。也可以下载 [Codex 插件包](dist/home-makeover-codex.zip)。详细说明见 [Codex 使用说明](plugins/home-makeover-codex/README.md)。

### ChatGPT

下载 [`dist/home-makeover-codex-skill.zip`](dist/home-makeover-codex-skill.zip)，在 **Skills → 添加 → 从电脑上传**（能否上传取决于你的套餐和工作区设置）。新开一个对话，开头写"用 home-makeover skill"。ChatGPT 自己能出效果图，不需要 key。上传的文件不会自动更新，更新时重新上传新的 ZIP。

这是 GitHub 下载，不是 OpenAI 插件目录里的上架版本。

### 其他 agent

把 `plugins/home-makeover/skills/home-makeover/` 文件夹放进它的 skills 目录。

## 怎么用

直接发照片、说你想怎么改就行。在 Claude Code 里也可以用命令：

| 命令 | 用途 |
|---|---|
| `/home-makeover:makeover` | 改造一个房间或角落 |
| `/home-makeover:whole-home` | 整屋改造 |
| `/home-makeover:will-it-fit` | 这件家具放我家合不合适 |
| `/home-makeover:try-in-room` | 贴商品链接，看每件放进你家的样子，切换对比，点商品看价格 |
| `/home-makeover:plan-doc` | 把定下的方案整理成能照着做的方案书 |

它一步一步来：先给判断和一张用你自己照片改出来的效果图；然后你选下一步看什么：买什么、尺寸和布局、怎么做，或者直接出完整报告。报告分三块：改造后的大图，每件商品上浮着价格标签（点开看价格和链接），左下角一张"改造前"小卡片；做法步骤，每步带用到的商品、可以找的师傅和能发给安装师傅的尺寸图；完整清单，默认折叠。

## 出图 key（只有 Claude 需要）

如果你用的环境自带改图能力（ChatGPT、Gemini，或者带图像工具的 Codex），会直接用它出图，不需要 key。Claude 本身不能生成图片，所以在 Claude 里用时，效果图要用你自己的出图服务，费用走你自己的账户。以下任选一个：

| 服务 | 环境变量 |
|---|---|
| OpenRouter（推荐） | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| 任何兼容 OpenAI 接口的服务 | `HOME_MAKEOVER_IMAGE_BASE_URL` · `HOME_MAKEOVER_IMAGE_KEY` · `HOME_MAKEOVER_IMAGE_MODEL` |

写进 `~/.zshrc`（`export OPENROUTER_API_KEY=...`），或者写进 `~/.config/home-makeover/keys.env`（每行 `名字=值`）。没有 key 也能用：它会先问你想用什么方式出图，也可以只给文字方案和尺寸图。

## 语言和地区

回答、尺寸图和方案书都用你的语言和当地单位：简体中文、繁体中文、英语、日语、韩语、西班牙语、法语、德语。按地区推荐当地的店，中国大陆、美国、日本、韩国、台湾有专门整理的店铺清单。

## 版本

| 版本包 | 文件夹 | 版本 | 说明 |
|---|---|---|---|
| Claude（Claude Code、Claude 网页版和桌面版、其他 agent） | [`plugins/home-makeover`](plugins/home-makeover) | 1.8.5 | 原版 |
| Codex 和 ChatGPT | [`plugins/home-makeover-codex`](plugins/home-makeover-codex) | 1.8.5 | 内容和 Claude 版相同，另外适配了 Codex 的提问工具，上架文字用英文 |

## 隐私和许可

Home Makeover 运行在你用的 AI 助手里，没有自己的服务器，不会把任何东西发给 DecorMake：照片由你的 AI 助手处理；只有你自己配置了出图服务，才会发给那家服务。商品链接指向第三方商店。隐私政策：https://aidecormake.com/privacy · 用户协议：https://aidecormake.com/terms · 反馈：[GitHub issues](https://github.com/dealism-ai/home-makeover/issues)

Copyright © 2026 Dealism PTE. LTD. 保留所有权利，见 [LICENSE](plugins/home-makeover/LICENSE)。
