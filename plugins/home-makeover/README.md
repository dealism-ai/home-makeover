# Home Makeover

A home makeover advisor for Claude. Send a photo of a room, a corner or a piece of furniture, and it works like an interior design consultant, one step at a time: first a diagnosis, one recommended direction and a render made from your own photo; then, when you ask, a shopping list with checked links, size diagrams, step-by-step instructions, and finally a makeover report you can share with family or an installer.

It also checks whether a piece of furniture will fit, shows products you paste as links inside your room, and plans a whole home. Replies, diagrams and reports use your language and local units, with store suggestions for mainland China, the US, Japan, Korea and Taiwan.

## Commands

Just send a photo and say what you want, or use a command:

| Command | Purpose |
|---|---|
| `/home-makeover:makeover` | Make over a room or a corner |
| `/home-makeover:whole-home` | Whole-home makeover |
| `/home-makeover:will-it-fit` | Will this piece of furniture fit |
| `/home-makeover:try-in-room` | See pasted products inside your own room and compare them |
| `/home-makeover:plan-doc` | Turn the agreed plan into a report |

## What it runs, sends and fetches

- **No server of ours.** The plugin is instructions, reference files and small local Python scripts. It sends nothing to Dealism.
- **Local scripts.** `floorplan.py`, `elevation.py`, `anchors.py` and `hotspot_preview.py` draw diagrams and check renders on your computer. They make no network requests.
- **Renders (optional).** Claude can't make images. If you set your own image-service key (OpenRouter, Google Gemini, OpenAI, fal, or an OpenAI-compatible service) as an environment variable or in `~/.config/home-makeover/keys.env`, `scripts/render.py` sends your room photo and the render instructions directly to that service, under your account. Without a key, nothing is sent and the plugin asks how you'd like to get renders. The key is never printed or sent anywhere else.
- **Product checks.** To verify products and prices, Claude opens public store and service pages (for example IKEA, Target, Nitori, Ohouse or PChome) with its usual web tools. No photos or personal details are sent to them, and no tracking or affiliate codes are added to links.
- **Files.** Reports, diagrams and a home profile (room sizes and preferences) are saved in your working folder.

Renders are illustrations, and sizes estimated from photos are approximate. Measure before you buy, and use a qualified professional for electrical, plumbing or structural work.

## Publisher and support

Published by Dealism PTE. LTD. Support: support@aidecormake.com or [GitHub issues](https://github.com/dealism-ai/home-makeover/issues). Privacy: https://aidecormake.com/privacy. Terms: https://aidecormake.com/terms.

Copyright © 2026 Dealism PTE. LTD. All rights reserved. See [LICENSE](LICENSE).
