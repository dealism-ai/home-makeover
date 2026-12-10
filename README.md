# Home Makeover

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

A plugin for Claude Code and Codex that works like an interior design consultant. Send a photo of a room, a corner, a piece of furniture or an inspiration picture, and it tells you whether the idea works and how to do it. You get a render of your own room, real shopping links, floor plans and elevations, steps, cost and time.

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

```bash
claude plugin marketplace add dealism-ai/home-makeover
claude plugin install home-makeover@home-makeover
```

Or run `/plugin` inside Claude Code and add the marketplace `dealism-ai/home-makeover`.

To update: `claude plugin update home-makeover@home-makeover`

## Codex 1.8.5 / ChatGPT skill download

```bash
codex plugin marketplace add dealism-ai/home-makeover
codex plugin add home-makeover@home-makeover-codex
```

For an existing Git marketplace installation, refresh the marketplace and install the current version. If you used an earlier local test folder, add the GitHub marketplace first:

```bash
codex plugin marketplace upgrade home-makeover-codex
codex plugin add home-makeover@home-makeover-codex
```

Download the [Codex plugin ZIP](dist/home-makeover-codex.zip) or the [standalone Skill ZIP](dist/home-makeover-codex-skill.zip). See the [Codex guide](plugins/home-makeover-codex/README.md) for requirements and testing. In Codex, mention `$home-makeover`, upload your room photo and describe your budget. Interactive questions use the host's available question tool, with a numbered menu as fallback; “Generate the complete report” is always offered before report delivery.

The Codex package is **1.8.5** and uses English listing metadata. Claude remains on **1.8.3** in its existing folder. GitHub downloads are independent of OpenAI Directory review; this release has not been approved or published in that directory.

## Image key

If your agent can already edit images (ChatGPT, Gemini, or Codex with an image tool), it uses that and you don't need a key. Claude can't generate images itself, so with Claude, renders use your own image service, billed to your own account. Pick one:

| Service | Environment variable |
|---|---|
| OpenRouter (recommended) | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| Any OpenAI-compatible service | `HOME_MAKEOVER_IMAGE_BASE_URL` · `HOME_MAKEOVER_IMAGE_KEY` · `HOME_MAKEOVER_IMAGE_MODEL` |

Put it in `~/.zshrc` (`export OPENROUTER_API_KEY=...`) or in `~/.config/home-makeover/keys.env` (one `NAME=VALUE` per line). Without a key the plugin still works: it asks how you'd like to make images, or gives you the plan and drawings without a render.

## Usage

Just send a photo and say what you want, or use a command:

| Command | Purpose |
|---|---|
| `/home-makeover:makeover` | Make over a room or a corner |
| `/home-makeover:whole-home` | Whole-home makeover |
| `/home-makeover:will-it-fit` | Will this piece of furniture fit my place |
| `/home-makeover:try-in-room` | Paste product links and see each one in your own room, switch to compare, tap to see the price |
| `/home-makeover:plan-doc` | Turn the agreed plan into a document you can work from |

It works one step at a time. First you get a verdict and one render. Then you choose whether to see what to buy, sizes or how to do it. Finally it puts everything into a report with three parts: a large after picture with a floating tag on every product (tap for price and link), a small "before" card to flip back to your photo, and buttons to switch between options, the steps (each with the products it uses, who to hire and a measured diagram you can send to the installer), and the full shopping list, folded away.

## Languages and regions

Replies, drawings and documents use your language and local units: Simplified and Traditional Chinese, English, Japanese, Korean, Spanish, French and German. Stores are suggested by region, with curated lists for mainland China, the US, Japan, Korea and Taiwan.

## Other ways to use it

- **ChatGPT**: download [`dist/home-makeover-codex-skill.zip`](dist/home-makeover-codex-skill.zip) and upload it under Skills → Add → Upload from your computer (availability depends on your plan and workspace settings). Renders use the image tools available in the current host.
- **claude.ai**: download [`dist/home-makeover.skill`](dist/home-makeover.skill) and upload it under Settings → Skills.
- **Codex**: run `codex plugin marketplace add dealism-ai/home-makeover`, `codex plugin add home-makeover@home-makeover-codex`.
- **Other agents**: copy the `plugins/home-makeover/skills/home-makeover/` folder into the agent's skills directory.
