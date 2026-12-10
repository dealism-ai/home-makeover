# Home Makeover 홈 인테리어 어드바이저

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어**

인테리어 디자이너처럼 상담해 주는 Claude Code 플러그인입니다. 방, 집의 한 코너, 가구, 참고하고 싶은 사진을 보내면 잘 어울리는지, 구체적으로 어떻게 하면 되는지 알려 줍니다. 내 방 사진을 바탕으로 한 예상 이미지, 실제 구매 링크, 평면도와 입면도, 작업 순서, 비용과 기간까지 제공합니다.

## 미리 보기

<table>
<tr>
<td width="50%"><img src="screenshots/ko/hero.jpg" alt=""><br><sub>리포트: 바꾼 후 이미지의 상품마다 가격 태그</sub></td>
<td width="50%"><img src="screenshots/ko/card.jpg" alt=""><br><sub>태그를 누르면 가격, 크기, 상품 링크</sub></td>
</tr>
<tr>
<td colspan="2"><img src="screenshots/ko/step.jpg" alt=""><br><sub>단계마다 쓰는 상품, 맡길 곳, 기사님용 치수 도면</sub></td>
</tr>
</table>

## 설치

```bash
claude plugin marketplace add dealism-ai/home-makeover
claude plugin install home-makeover@home-makeover
```

Claude Code에서 `/plugin`을 입력하고 마켓플레이스 `dealism-ai/home-makeover`을 추가해 설치할 수도 있습니다.

업데이트: `claude plugin update home-makeover@home-makeover`

## 이미지 생성 키

사용하는 환경에 이미지 편집 기능이 있으면(ChatGPT, Gemini, 이미지 도구가 있는 Codex) 그 기능으로 만들기 때문에 키가 필요 없습니다. Claude는 직접 이미지를 만들 수 없어서, Claude에서 쓸 때는 사용자가 준비한 이미지 생성 서비스로 예상 이미지를 만들고 비용은 사용자 계정으로 청구됩니다. 아래 중 하나를 설정하세요.

| 서비스 | 환경 변수 |
|---|---|
| OpenRouter (추천) | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| OpenAI 호환 서비스 | `HOME_MAKEOVER_IMAGE_BASE_URL` · `HOME_MAKEOVER_IMAGE_KEY` · `HOME_MAKEOVER_IMAGE_MODEL` |

`~/.zshrc`에 적거나(`export OPENROUTER_API_KEY=...`) `~/.config/home-makeover/keys.env`에 한 줄에 하나씩 `이름=값` 형식으로 적으면 됩니다. 키가 없어도 사용할 수 있습니다. 이 경우 이미지를 어떻게 만들지 먼저 물어보거나, 글로 된 계획과 치수도만 제공합니다.

## 사용 방법

사진을 보내고 원하는 것을 말하면 됩니다. 명령어도 쓸 수 있습니다.

| 명령어 | 용도 |
|---|---|
| `/home-makeover:makeover` | 방이나 코너 꾸미기 |
| `/home-makeover:whole-home` | 집 전체 인테리어 |
| `/home-makeover:will-it-fit` | 이 가구가 우리 집에 맞는지 |
| `/home-makeover:try-in-room` | 상품 링크를 붙이면 우리 집에 놓은 모습을 각각 보여 주고, 전환해서 비교, 누르면 가격 표시 |
| `/home-makeover:plan-doc` | 정해진 계획을 그대로 따라 할 수 있는 계획서로 정리 |

한 번에 다 보여 주지 않고 한 단계씩 진행합니다. 먼저 판단과 예상 이미지 한 장을 보여 주고, 그다음 살 것, 치수, 작업 방법 중 무엇을 볼지 고르면 마지막에 리포트로 정리합니다. 리포트는 세 부분입니다. 바꾼 후의 큰 이미지(상품마다 붙은 태그를 누르면 가격과 링크, 왼쪽 아래 작은 카드로 바꾸기 전 보기, 여러 안은 전환해서 비교), 단계별 방법(단계마다 쓰는 상품, 맡길 수 있는 곳, 치수를 적은 도면 — 그대로 기사님께 보낼 수 있어요), 접어 둔 전체 목록.

## 언어와 지역

답변, 치수도, 계획서는 사용자의 언어와 현지 단위로 만듭니다. 한국어, 영어, 중국어(간체·번체), 일본어, 스페인어, 프랑스어, 독일어를 지원합니다. 쇼핑몰은 지역에 맞게 추천하며, 한국, 미국, 일본, 대만, 중국 본토는 많이 쓰는 쇼핑몰을 정리해 두었습니다. 월세·전세라면 원상복구가 가능한 방법으로 제안합니다.

## 다른 사용 방법

- **ChatGPT**: [`dist/home-makeover-codex-skill.zip`](dist/home-makeover-codex-skill.zip)을 내려받아 Skills → 추가 → 컴퓨터에서 업로드합니다(사용 가능 여부는 요금제와 워크스페이스 설정에 따라 다릅니다). 예상 이미지는 ChatGPT가 직접 만듭니다.
- **claude.ai**: [`dist/home-makeover.skill`](dist/home-makeover.skill)을 내려받아 설정 → Skills에서 업로드합니다.
- **Codex**: `codex plugin marketplace add dealism-ai/home-makeover`, `codex plugin add home-makeover@home-makeover-codex` 를 실행합니다.
- **다른 에이전트**: `plugins/home-makeover/skills/home-makeover/` 폴더를 해당 에이전트의 skills 디렉터리에 넣습니다.

## Codex 1.8.5 / ChatGPT Skill

[Codex installation guide](plugins/home-makeover-codex/README.md) · [Plugin ZIP](dist/home-makeover-codex.zip) · [Skill ZIP](dist/home-makeover-codex-skill.zip)

Codex: **1.8.5**. Claude: **1.8.3**.
