# Home Makeover 인테리어 어드바이저

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어**

[DecorMake](https://aidecormake.com)에서 만든 무료 인테리어 스킬입니다. **Claude**(Claude Code, Claude 웹·데스크톱 앱), **Codex**, **ChatGPT**에서 쓸 수 있습니다. 방, 코너, 가구, 참고 이미지 사진을 보내면 인테리어 디자이너처럼 어울리는지, 어떻게 하면 되는지 알려 줍니다. 내 방 사진으로 만든 예상 이미지, 실제로 살 수 있는 상품 링크, 평면도와 입면도, 진행 순서, 비용과 기간까지 정리해 줍니다.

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

| 어디서 쓰나요 | 설치 방법 | 버전 |
|---|---|---|
| [Claude Code](#claude-code) | 명령어 두 줄 | 1.8.3 |
| [Claude 웹·데스크톱 앱](#claude-웹데스크톱-앱) | 이 저장소를 플러그인 마켓플레이스로 추가하거나 파일 업로드 | 1.8.3 |
| [Codex](#codex) | 명령어 두 줄 | 1.8.5 |
| [ChatGPT](#chatgpt) | Skills에 ZIP 업로드 | 1.8.5 |
| [다른 에이전트](#다른-에이전트) | 폴더 복사 | 1.8.3 |

### Claude Code

```bash
claude plugin marketplace add dealism-ai/home-makeover
claude plugin install home-makeover@home-makeover
```

Claude Code에서 `/plugin`을 열고 마켓플레이스 `dealism-ai/home-makeover`를 추가한 뒤 설치해도 됩니다.

업데이트: `claude plugin update home-makeover@home-makeover`. 자동 업데이트를 원하면 `/plugin` → **Marketplaces** → `home-makeover`를 선택하고 자동 업데이트를 켜세요.

### Claude 웹·데스크톱 앱

- **이 저장소에서 추가**: **Customize → Plugins → Add → Add marketplace**를 열고 `dealism-ai/home-makeover`를 입력한 뒤 Home Makeover를 추가합니다. 여기서 추가한 플러그인은 Claude Code에도 동기화됩니다.
- **파일 업로드**: [`dist/home-makeover.skill`](dist/home-makeover.skill)을 내려받아 **Settings → Skills**에서 업로드합니다. 업로드한 파일은 자동으로 업데이트되지 않으니, 업데이트할 때는 새 파일을 다시 올려 주세요.

Claude는 이미지를 직접 만들 수 없어서 예상 이미지에는 본인의 [이미지 생성 키](#이미지-생성-키claude만-필요)가 필요합니다.

### Codex

```bash
codex plugin marketplace add dealism-ai/home-makeover
codex plugin add home-makeover@home-makeover-codex
```

이미 설치했다면 이렇게 업데이트합니다:

```bash
codex plugin marketplace upgrade home-makeover-codex
codex plugin add home-makeover@home-makeover-codex
```

예전에 로컬 테스트 폴더로 설치했다면 먼저 위의 GitHub 마켓플레이스를 다시 추가하세요. 업데이트 후에는 새 대화를 시작합니다. Codex에서 `$home-makeover`를 입력하고 방 사진을 올린 뒤 예산을 알려 주세요. [Codex 플러그인 ZIP](dist/home-makeover-codex.zip)도 내려받을 수 있습니다. 자세한 내용은 [Codex 가이드](plugins/home-makeover-codex/README.md)를 보세요.

### ChatGPT

[`dist/home-makeover-codex-skill.zip`](dist/home-makeover-codex-skill.zip)을 내려받아 **Skills → 추가 → 컴퓨터에서 업로드**로 올립니다(요금제와 워크스페이스 설정에 따라 다릅니다). 새 채팅을 열고 처음에 "home-makeover 스킬을 써 줘"라고 적어 주세요. ChatGPT는 직접 예상 이미지를 만들 수 있어 키가 필요 없습니다. 업로드한 파일은 자동으로 업데이트되지 않으니, 업데이트할 때는 새 ZIP을 다시 올려 주세요.

GitHub에서 내려받는 버전이며, OpenAI 플러그인 디렉터리에 등록된 버전은 아닙니다.

### 다른 에이전트

`plugins/home-makeover/skills/home-makeover/` 폴더를 해당 에이전트의 skills 디렉터리에 넣습니다.

## 사용 방법

사진을 보내고 원하는 걸 적기만 하면 됩니다. Claude Code에서는 명령어도 쓸 수 있습니다:

| 명령어 | 용도 |
|---|---|
| `/home-makeover:makeover` | 방이나 코너 꾸미기 |
| `/home-makeover:whole-home` | 집 전체 인테리어 |
| `/home-makeover:will-it-fit` | 이 가구가 우리 집에 맞는지 |
| `/home-makeover:try-in-room` | 상품 링크를 붙이면 우리 집에 놓은 모습을 각각 보여 주고, 전환해서 비교, 누르면 가격 표시 |
| `/home-makeover:plan-doc` | 정해진 계획을 그대로 따라 할 수 있는 계획서로 정리 |

한 단계씩 진행합니다. 먼저 진단과 내 사진으로 만든 예상 이미지 한 장을 보여 주고, 다음으로 무엇을 살지, 크기와 배치, 하는 방법, 또는 전체 리포트 중 무엇을 볼지 고릅니다. 리포트는 세 부분입니다. 바꾼 후의 큰 이미지(상품마다 가격 태그, 누르면 가격과 링크)와 왼쪽 아래 '바꾸기 전' 작은 카드, 단계별 방법(쓰는 상품, 맡길 곳, 기사님께 보낼 치수 도면 포함), 접혀 있는 전체 목록입니다.

## 이미지 생성 키(Claude만 필요)

사용하는 환경에 이미지 편집 기능이 있으면(ChatGPT, Gemini, 이미지 도구가 있는 Codex) 그 기능으로 만들기 때문에 키가 필요 없습니다. Claude는 직접 이미지를 만들 수 없어서, Claude에서 쓸 때는 사용자가 준비한 이미지 생성 서비스로 예상 이미지를 만들고 비용은 사용자 계정으로 청구됩니다. 아래 중 하나를 설정하세요.

| 서비스 | 환경 변수 |
|---|---|
| OpenRouter(추천) | `OPENROUTER_API_KEY` |
| Google Gemini | `GEMINI_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| fal | `FAL_KEY` |
| OpenAI 호환 서비스 | `HOME_MAKEOVER_IMAGE_BASE_URL` · `HOME_MAKEOVER_IMAGE_KEY` · `HOME_MAKEOVER_IMAGE_MODEL` |

`~/.zshrc`에 적거나(`export OPENROUTER_API_KEY=...`) `~/.config/home-makeover/keys.env`에 한 줄에 하나씩 `이름=값` 형태로 적습니다. 키가 없어도 쓸 수 있습니다. 이 경우 이미지를 어떻게 만들지 먼저 묻거나, 글로 된 계획과 치수 도면만 드립니다.

## 언어와 지역

답변, 도면, 계획서는 사용자의 언어와 현지 단위로 만듭니다: 중국어 간체·번체, 영어, 일본어, 한국어, 스페인어, 프랑스어, 독일어. 매장은 지역에 맞춰 추천하며, 중국 본토·미국·일본·한국·대만은 따로 정리한 매장 목록이 있습니다.

## 버전

| 패키지 | 폴더 | 버전 | 설명 |
|---|---|---|---|
| Claude(Claude Code, Claude 웹·데스크톱 앱, 다른 에이전트) | [`plugins/home-makeover`](plugins/home-makeover) | 1.8.3 | 원본 |
| Codex와 ChatGPT | [`plugins/home-makeover-codex`](plugins/home-makeover-codex) | 1.8.5 | 1.8.3 기반, Codex 질문 도구 지원, '전체 리포트 만들기' 선택지를 항상 표시 |

## 개인정보와 라이선스

Home Makeover는 사용하는 AI 어시스턴트 안에서 동작하며, 별도 서버가 없고 DecorMake로 아무것도 보내지 않습니다. 사진은 AI 어시스턴트가 처리하고, 직접 이미지 생성 서비스를 설정한 경우에만 그 서비스로 전송됩니다. 상품 링크는 외부 매장으로 연결됩니다. 개인정보 처리방침: https://aidecormake.com/privacy · 이용약관: https://aidecormake.com/terms · 문의: [GitHub issues](https://github.com/dealism-ai/home-makeover/issues)

Copyright © 2026 Dealism PTE. LTD. All rights reserved. [LICENSE](plugins/home-makeover/LICENSE)를 참고하세요.
