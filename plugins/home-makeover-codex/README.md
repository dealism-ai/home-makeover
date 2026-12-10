# Home Makeover for Codex / ChatGPT — 1.8.5

Home Makeover is a skills-only home makeover advisor published by Dealism PTE. LTD. It uses the current host's available photo-editing, browsing and local file tools to help with room makeovers, furniture fit, regional shopping recommendations, layouts and implementation reports.

The plugin does not operate an MCP server or receive room photos at a Dealism backend. Photos and prompts are processed by the host and any image service the user explicitly selects. Local drawing scripts run in the host execution environment. Optional external image rendering requires the user's own image-service configuration and is not needed when the host supports photo editing. Available tools depend on the host. The skill does not itself enable image generation or browser access.

It is free, recommends products using external shopping links and does not accept payments or complete purchases. Photo-derived sizes and generated images are estimates, not construction measurements. Verify before buying or renovating.

Website: https://github.com/dealism-ai/home-makeover
Support: https://github.com/dealism-ai/home-makeover/issues
Privacy: https://aidecormake.com/privacy
Terms: https://aidecormake.com/terms

Version 1.8.5 is the ChatGPT/Codex adaptation of the Home Makeover 1.8.3 source. It includes host-aware interactive questions, a complete-report entry and English listing metadata. The original Claude package is maintained separately in `plugins/home-makeover` at version 1.8.3.

## Install in Codex

```bash
codex plugin marketplace add dealism-ai/home-makeover
codex plugin add home-makeover@home-makeover-codex
```

To refresh a Git marketplace installation:

```bash
codex plugin marketplace upgrade home-makeover-codex
codex plugin add home-makeover@home-makeover-codex
```

If you previously installed from a local snapshot or test folder, add the GitHub marketplace again before running the refresh commands above. Start a new conversation after updating so the new instructions can be loaded.

You can also download the [plugin ZIP](../../dist/home-makeover-codex.zip) for a client that accepts plugin archives, or the [standalone Skill ZIP](../../dist/home-makeover-codex-skill.zip). In a ChatGPT workspace that supports skill uploads, open Plugins → Skills → Add → Upload from your computer. Availability depends on the account and workspace settings. This GitHub release is not an approval or publication in the OpenAI public Plugin Directory.

## Try it

1. In Codex, mention `$home-makeover`, upload a room photo, and provide a budget and purchase region.
2. Ask for a room makeover. The skill uses an available photo-editing tool when the host provides one. It cannot enable missing tools.
3. After the first proposal, choose shopping, layout, implementation steps, or the complete report. A supported question tool displays the choices; otherwise they appear as a numbered menu.
4. Say “Generate the complete report” to receive the before/after, product links and budget, size diagrams, steps and timing. The report uses this package's own templates.

English listing metadata does not restrict the response language. Replies and reports use the user's language and local units. Product prices and availability require fresh checks; inferred room dimensions must be identified as estimates.

## Local scripts

The layout/elevation scripts require Python 3. The image checks use Pillow; optional PNG export can require CairoSVG. The host must provide execution and writable output files. The skill should report unavailable capabilities rather than claim a tool ran successfully.

## Rebuild downloads

From the repository root:

```bash
python3 scripts/package-codex.py
```

This rebuilds only `dist/home-makeover-codex.zip` and `dist/home-makeover-codex-skill.zip`.
