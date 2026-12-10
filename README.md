# Home Makeover

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

A free interior design skill by [DecorMake](https://aidecormake.com) for **Claude** (Claude Code, the Claude app), **Codex** and **ChatGPT**. Send a photo of a room, a corner, a piece of furniture or an inspiration picture, and it works like an interior design consultant: it tells you whether the idea works and how to do it, with a render of your own room, real shopping links, floor plans and elevations, steps, cost and time.

## Preview

<table>
<tr>
<td width="50%"><img src="screenshots/en/hero.jpg" alt=""><br><sub>The report: every product in the after picture carries a price tag</sub></td>
<td width="50%"><img src="screenshots/en/card.jpg" alt=""><br><sub>Tap a tag: price, size and a link to the product</sub></td>
</tr>
<tr>
<td colspan="2"><img src="screenshots/en/step.jpg" alt=""><br><sub>Each step lists the products it uses, who to hire and a measured diagram for the installer</sub></td>
</tr>
</table>

## Install

| Where you use it | How to install | Version |
|---|---|---|
| [Claude Code](#claude-code) | Two commands | 1.8.3 |
| [Claude app](#claude-app-claudeai-and-desktop) (claude.ai, desktop) | Add this repo as a plugin marketplace, or upload a file | 1.8.3 |
| [Codex](#codex) | Two commands | 1.8.5 |
| [ChatGPT](#chatgpt) | Upload a ZIP under Skills | 1.8.5 |
| [Other agents](#other-agents) | Copy a folder | 1.8.3 |

### Claude Code

```bash
claude plugin marketplace add dealism-ai/home-makeover
claude plugin install home-makeover@home-makeover
```

Or run `/plugin` inside Claude Code and add the marketplace `dealism-ai/home-makeover`.

To update: `claude plugin update home-makeover@home-makeover`. To update automatically, run `/plugin`, open **Marketplaces**, select `home-makeover` and turn on auto-update.

### Claude app (claude.ai and desktop)

- **From this repo**: open **Customize → Plugins → Add → Add marketplace** and enter `dealism-ai/home-makeover`, then add Home Makeover. Plugins added here also sync to Claude Code.
- **Or upload a file**: download [`dist/home-makeover.skill`](dist/home-makeover.skill) and upload it under **Settings → Skills**. An uploaded file does not update itself; upload the new file to update.

Claude can't make images itself, so renders need your own [image key](#image-key-claude-only).

### Codex

```bash
codex plugin marketplace add dealism-ai/home-makeover
codex plugin add home-makeover@home-makeover-codex
```

To update an existing installation:

```bash
codex plugin marketplace upgrade home-makeover-codex
codex plugin add home-makeover@home-makeover-codex
```

If you installed an earlier local test folder, add the GitHub marketplace first. Start a new conversation after updating. In Codex, mention `$home-makeover`, upload your room photo and describe your budget. You can also download the [Codex plugin ZIP](dist/home-makeover-codex.zip). Details: [Codex guide](plugins/home-makeover-codex/README.md).

### ChatGPT

Download [`dist/home-makeover-codex-skill.zip`](dist/home-makeover-codex-skill.zip) and upload it under **Skills → Add → Upload from your computer** (availability depends on your plan and workspace settings). Start a new chat and begin with "Use the home-makeover skill". ChatGPT makes the renders itself, so no key is needed. An uploaded file does not update itself; upload the new ZIP to update.

This is a GitHub download, not a listing in the OpenAI plugin directory.

### Other agents

Copy the `plugins/home-makeover/skills/home-makeover/` folder into the agent's skills directory.

## Usage

Just send a photo and say what you want. In Claude Code you can also use a command:

| Command | Purpose |
|---|---|
| `/home-makeover:makeover` | Make over a room or a corner |
| `/home-makeover:whole-home` | Whole-home makeover |
| `/home-makeover:will-it-fit` | Will this piece of furniture fit my place |
| `/home-makeover:try-in-room` | Paste product links and see each one in your own room, switch to compare, tap to see the price |
| `/home-makeover:plan-doc` | Turn the agreed plan into a document you can work from |

It works one step at a time. First you get a verdict and one render made from your own photo. Then you choose what to see next: what to buy, sizes and layout, how to do it, or the complete report. The report has three parts: a large after picture with a floating tag on every product (tap for price and link) and a small "before" card; the steps, each with the products it uses, who to hire and a measured diagram you can send to the installer; and the full shopping list, folded away.

## Image key (Claude only)

If your agent can already edit images (ChatGPT, Gemini, or Codex with an image tool), it uses that and you don't need a key. Claude can't generate images, so with Claude, renders use your own image service, billed to your own account. Pick one:

| Service | Environment variable |
|---|---|
| OpenRouter (recommended) | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| Any OpenAI-compatible service | `HOME_MAKEOVER_IMAGE_BASE_URL` · `HOME_MAKEOVER_IMAGE_KEY` · `HOME_MAKEOVER_IMAGE_MODEL` |

Put it in `~/.zshrc` (`export OPENROUTER_API_KEY=...`) or in `~/.config/home-makeover/keys.env` (one `NAME=VALUE` per line). Without a key it still works: it asks how you'd like to make images, or gives you the plan and drawings without a render.

## Languages and regions

Replies, drawings and documents use your language and local units: Simplified and Traditional Chinese, English, Japanese, Korean, Spanish, French and German. Stores are suggested by region, with curated lists for mainland China, the US, Japan, Korea and Taiwan.

## Versions

| Package | Folder | Version | Notes |
|---|---|---|---|
| Claude (Claude Code, Claude app, other agents) | [`plugins/home-makeover`](plugins/home-makeover) | 1.8.3 | The original package |
| Codex and ChatGPT | [`plugins/home-makeover-codex`](plugins/home-makeover-codex) | 1.8.5 | Based on 1.8.3; adds Codex question tools and an always-available "complete report" option |

## Privacy and license

Home Makeover runs inside the assistant you use. It has no server of its own and sends nothing to DecorMake: photos are handled by your assistant, and by an image service only if you set one up yourself. Product links go to third-party stores. Privacy: https://aidecormake.com/privacy · Terms: https://aidecormake.com/terms · Support: [GitHub issues](https://github.com/dealism-ai/home-makeover/issues)

Copyright © 2026 Dealism PTE. LTD. All rights reserved. See [LICENSE](plugins/home-makeover/LICENSE).
