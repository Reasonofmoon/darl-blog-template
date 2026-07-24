# SPEC: seo-blog-pipeline Portable Skill

| 필드 | 값 |
|------|-----|
| **Package name** | `seo-blog-pipeline` |
| **Version** | `1.1.0` |
| **Schema version** | `1` |
| **Status** | Normative (정본) |
| **Locale** | ko (primary), en identifiers |
| **Last updated** | 2026-07-24 |
| **Entry** | `skill/SKILL.md` |
| **Manifest** | `skill/manifest.json` |
| **Source harness** | `.claude/agents/*`, `.claude/skills/*` |

이 문서는 **다른 로컬 머신·다른 프로젝트·다른 에이전트 런타임**에서 본 파이프라인을 스킬로 설치·실행하기 위한 계약이다.  
구현 파일과 충돌하면 **이 SPEC + manifest가 우선**하고, 구현을 SPEC에 맞게 고친다.

---

## 목차

1. [목적과 범위](#1-목적과-범위)
2. [용어](#2-용어)
3. [설치 (다른 로컬)](#3-설치-다른-로컬)
4. [패키지 레이아웃](#4-패키지-레이아웃)
5. [런타임 계약](#5-런타임-계약)
6. [워크플로우 상태 머신](#6-워크플로우-상태-머신)
7. [입출력 스키마](#7-입출력-스키마)
8. [에이전트·스킬 매핑](#8-에이전트스킬-매핑)
9. [채널·게시 UX 계약](#9-채널게시-ux-계약)
10. [에이전트 실행 프로토콜](#10-에이전트-실행-프로토콜)
11. [경로 해석 규칙](#11-경로-해석-규칙)
12. [호스트 연동 매트릭스](#12-호스트-연동-매트릭스)
13. [보안·안전](#13-보안안전)
14. [호환성·버전](#14-호환성버전)
15. [검증·수락 기준](#15-검증수락-기준)
16. [문제 해결](#16-문제-해결)
17. [변경 관리](#17-변경-관리)

---

## 1. 목적과 범위

### 1.1 목적

SEO 블로그 콘텐츠를 아래 끝까지 생산·게시하는 **재현 가능한 에이전트 하네스**를, 원 레포 밖에서도 스킬 한 개로 불러 쓰게 한다.

```
기획 → 프롬프트 → 초안 → SEO 검수 → 패키지/PREVIEW
  → 사용자 승인 → 채널 게시 → URL/로그 검증
```

### 1.2 In scope

- 에이전트 정의 6종 + 스킬 7종 (오케스트레이터 포함)
- 워크스페이스 산출물 규약 (`_workspace/`, `output/`)
- 채널: `github` | `velog` | `tistory` | `naver` | `file` | `multi`
- Claude Code / Grok Build / Codex / Cursor / 범용 에이전트에서의 로드 방법
- Windows(PowerShell) · macOS/Linux(bash) 설치 스크립트

### 1.3 Out of scope

- 네이버/티스토리 비공식 로그인 자동화·자격 증명 저장
- 원 앱(`index.html`) UI를 다른 머신에 반드시 배포하는 것 (선택)
- CMS 유료 API 키 제공

### 1.4 성공 정의 (Normative)

파이프라인 **전체 성공**은 다음 중 하나다.

1. `output/blog-{slug}/meta.json` 의 `status` 가 `published` 또는 `verified`
2. 사용자가 확인 게이트에서 `cancel` → `status=cancelled` (정상 종료, 실패 아님)

`status=packaged` 또는 `awaiting_confirm` 만으로 “완료”라고 사용자에게 보고하는 것은 **SPEC 위반**이다.

---

## 2. 용어

| 용어 | 정의 |
|------|------|
| **SKILL_ROOT** | 설치된 `seo-blog-pipeline` 디렉터리 (엔트리 `SKILL.md` 위치) |
| **WORK_ROOT** | 산출물을 쓸 작업 루트 (기본: 현재 프로젝트 cwd) |
| **SOURCE_REPO** | 이 하네스가 온 git 레포 루트 (darl-blog-template / spookfish) |
| **Harness** | `.claude/agents` + `.claude/skills` 집합 |
| **Bundle** | 설치 시 SKILL_ROOT 아래로 복사된 agents/skills 스냅샷 |
| **Orchestrator** | `blogging-orchestrator` 스킬 |
| **Confirm gate** | 게시 전 사용자 명시 승인 단계 |

---

## 3. 설치 (다른 로컬)

### 3.1 사전 요구

| 항목 | 필수 | 설명 |
|------|------|------|
| Git | 권장 | clone / 업데이트 |
| 에이전트 호스트 | 필수 | Claude Code, Grok, Cursor, Codex 등 스킬 로드 가능 환경 |
| Node/Python | 불필요 | 파이프라인 자체는 마크다운·파일 I/O |
| 네트워크 | 선택 | 리서치·원격 push·플랫폼 접속 |

### 3.2 방식 A — 설치 스크립트 (권장)

SOURCE_REPO를 clone한 뒤:

**Windows (PowerShell 7+)**

```powershell
cd path\to\darl-blog-template   # 또는 spookfish worktree
.\skill\install.ps1
# 옵션:
#   .\skill\install.ps1 -Target claude        # ~/.claude/skills
#   .\skill\install.ps1 -Target agents        # ~/.agents/skills
#   .\skill\install.ps1 -Target grok          # ~/.grok/skills
#   .\skill\install.ps1 -Target all
#   .\skill\install.ps1 -ProjectPath C:\work\my-blog
```

**macOS / Linux**

```bash
cd path/to/darl-blog-template
chmod +x skill/install.sh
./skill/install.sh
# TARGET=claude|agents|grok|all PROJECT_PATH=/path/to/project ./skill/install.sh
```

스크립트 동작:

1. `SKILL_ROOT` 생성 (`seo-blog-pipeline`)
2. `SKILL.md`, `SPEC.md`, `manifest.json` 복사
3. `.claude/agents` → `bundle/agents`
4. `.claude/skills` → `bundle/skills`
5. `SOURCE_REPO` 절대경로를 `bundle/SOURCE_REPO.txt`에 기록
6. (옵션) 프로젝트 모드면 `PROJECT/.claude/agents|skills`에 병합 복사

### 3.3 방식 B — 수동 복사

```text
1. 이 레포 clone
2. mkdir -p ~/.claude/skills/seo-blog-pipeline
3. cp skill/SKILL.md skill/SPEC.md skill/manifest.json → 위 경로
4. cp -R .claude/agents → .../bundle/agents
5. cp -R .claude/skills → .../bundle/skills
6. echo /abs/path/to/repo > .../bundle/SOURCE_REPO.txt
```

### 3.4 방식 C — 프로젝트 로컬 하네스만

다른 앱 저장소에서 파이프라인만 쓰려면:

```text
my-project/
  .claude/
    agents/     ← SOURCE .claude/agents 복사
    skills/     ← SOURCE .claude/skills 복사
  CLAUDE.md     ← 트리거 포인터 추가 (아래 템플릿)
```

`CLAUDE.md` 포인터 템플릿:

```markdown
## 하네스: seo-blog-pipeline

**트리거:** 블로그 작성·발행·go-live·이어서 게시 요청 시
`blogging-orchestrator` 스킬(또는 글로벌 `seo-blog-pipeline`)을 사용하라.

**정본 스펙:** (설치된) seo-blog-pipeline/SPEC.md
```

### 3.5 방식 D — 스킬 디렉터리만 심볼릭 링크

```bash
ln -s /path/to/repo/skill ~/.claude/skills/seo-blog-pipeline
# bundle이 없으면 설치 스크립트 -LinkBundle 또는 수동 bundle 생성
```

Windows:

```powershell
New-Item -ItemType Junction -Path "$env:USERPROFILE\.claude\skills\seo-blog-pipeline" `
  -Target "C:\path\to\repo\skill"
```

Junction/symlink 사용 시에도 **`bundle/`는 반드시 존재**하거나, SPEC §11에 따라 SOURCE_REPO `.claude`로 resolve 가능해야 한다.

### 3.6 설치 검증

```text
[ ] SKILL_ROOT/SKILL.md 존재
[ ] SKILL_ROOT/SPEC.md 존재
[ ] SKILL_ROOT/manifest.json 의 version 읽힘
[ ] bundle/skills/blogging-orchestrator/SKILL.md 또는 SOURCE_REPO/.claude/... 존재
[ ] bundle/agents/ 에 6개 md
[ ] 호스트가 스킬 목록에 seo-blog-pipeline 표시 (재시작 필요할 수 있음)
```

검증 스크립트: `skill/scripts/verify-install.ps1` / `verify-install.sh`

---

## 4. 패키지 레이아웃

### 4.1 소스 레포 (정본 위치)

```text
<SOURCE_REPO>/
  skill/
    SKILL.md                 # 엔트리 (글로벌 스킬명 seo-blog-pipeline)
    SPEC.md                  # 본 문서
    manifest.json
    install.ps1
    install.sh
    scripts/
      verify-install.ps1
      verify-install.sh
    references/
      claude-md-snippet.md
      request.example.md
      meta.schema.json
  .claude/
    agents/                  # 정본 에이전트 6
    skills/                  # 정본 스킬 7 + references
  CLAUDE.md                  # 레포 내 포인터
  tasks/                     # 설계 이력 (런타임 비필수)
```

### 4.2 설치 후 SKILL_ROOT

```text
seo-blog-pipeline/
  SKILL.md
  SPEC.md
  manifest.json
  bundle/
    SOURCE_REPO.txt
    agents/
      content-planner.md
      prompt-engineer.md
      blog-writer.md
      seo-reviewer.md
      publisher.md
      publish-runner.md
    skills/
      content-plan/SKILL.md
      blog-prompt-craft/SKILL.md
      blog-prompt-craft/references/eupmd-template.md
      blog-draft/SKILL.md
      seo-audit/SKILL.md
      blog-publish/SKILL.md
      blog-go-live/SKILL.md
      blog-go-live/references/*.md
      blogging-orchestrator/SKILL.md
```

### 4.3 WORK_ROOT 런타임 산출물

```text
<WORK_ROOT>/
  _workspace/
    00_input/request.md
    01_content-planner_plan.md
    02_prompt-engineer_prompt.md
    03_blog-writer_draft.md
    04_seo-reviewer_audit.md
    05_publisher_package.md
    06_publish_runner_status.md
  output/
    blog-{slug}/
      post.md
      prompt.md
      seo-report.md
      meta.json
      PREVIEW.md
      publish-log.md
      channels/
        github.md
        velog.md
        tistory.md
        naver.md
```

`_workspace/` 는 gitignore 권장. `output/` 커밋 여부는 프로젝트 정책.

---

## 5. 런타임 계약

### 5.1 필수 도구 능력

| 능력 | 용도 |
|------|------|
| 파일 Read/Write | 전 단계 산출물 |
| 디렉터리 생성 | `_workspace`, `output` |
| (권장) Subagent | 역할 분리 실행 |
| (선택) Shell + git | github 채널 커밋/푸시 |
| (선택) Web | 키워드 조사 |

### 5.2 모델

하네스 원 설계는 Agent 호출 시 `model: "opus"` 를 권장한다.  
호스트가 해당 모델을 지원하지 않으면 **호스트 최고 추론 모델**로 대체하고, request.md `notes`에 `model_fallback: true`를 기록한다.

### 5.3 실행 모드

| 모드 | 설명 |
|------|------|
| **full** | Phase 0→7 전체 |
| **partial** | 사용자 표현에 따른 부분 재실행 (오케스트레이터 표) |
| **resume-publish** | 패키지 존재 시 Phase 5–6만 |
| **plan-only** | planner(+ 선택 prompt)에서 중지 — 사용자가 명시한 경우만 완료 허용 |

### 5.4 완료 보고 최소 필드

사용자 최종 메시지에 포함:

1. title / primary_keyword  
2. channel / status  
3. `published_url` 또는 로컬 `output/...` 경로  
4. 다음 CTA 1개 (실패·대기 시)

---

## 6. 워크플로우 상태 머신

```text
                    ┌─────────────┐
                    │   (start)   │
                    └──────┬──────┘
                           ▼
                      planning …
                           ▼
                      drafted
                           ▼
                    seo_loop (≤2)
                           ▼
                      packaged ──────────────┐
                           ▼                 │
                    preview_ready            │
                           ▼                 │
                  awaiting_confirm           │
                    │    │     │             │
              yes   │  edit  channel/cancel  │
                    ▼    │     │             │
               publishing │     └──► packaged/cancelled
                    │    └──► (rewrite) ──┘
                    ▼
            published ──► verified
                    │
                    └──► failed
```

| status | 의미 | 사용자에게 “끝”? |
|--------|------|------------------|
| packaged | 파일 준비됨 | 아니오 |
| preview_ready / awaiting_confirm | 승인 대기 | 아니오 |
| publishing | 게시 중 | 아니오 |
| published | 게시됨 (URL 미검증 가능) | 예 (검증 권장) |
| verified | URL/체크리스트 확인 | 예 |
| failed | 실패, 재시도 가능 | 예 (실패로 보고) |
| cancelled | 사용자 취소 | 예 |

---

## 7. 입출력 스키마

### 7.1 request.md (입력)

경로: `_workspace/00_input/request.md`

```markdown
# Request
- topic: string (required)
- channel: github|velog|tistory|naver|file|multi
- visibility: public|unlisted|draft
- language: ko|en
- content_type: educational|tips|review|story|news|comparison
- difficulty: beginner|intermediate|advanced
- audience: string
- length: short|medium|long
- tone: string[] 
- keywords: string (optional)
- auto_publish_after_preview: false
- work_root: string (optional absolute)
- notes: string
```

예시는 `skill/references/request.example.md`.

### 7.2 meta.json (출력 정본 상태)

경로: `output/blog-{slug}/meta.json`  
JSON Schema: `skill/references/meta.schema.json`

필수 키:

- `slug`, `title`, `status`, `channel`, `created_at`
- 게시 후: `published_url`, `published_at` (없을 수 있음)

### 7.3 단계 산출물 파일명 (Normative)

| Phase | File |
|-------|------|
| 0 | `00_input/request.md` |
| 1 | `01_content-planner_plan.md` |
| 2 | `02_prompt-engineer_prompt.md` |
| 3 | `03_blog-writer_draft.md` |
| 4 | `04_seo-reviewer_audit.md` |
| 5 | `05_publisher_package.md` |
| 6 | `06_publish_runner_status.md` |

파일명 변경 시 오케스트레이터·전 에이전트 동시 수정 필요 (메이저 버전 범프).

### 7.4 SEO audit verdict

`PASS` | `FIX` | `REDO` 만 사용.  
`REDO` 에서 게시 Phase 진입 금지 (리더 강제 예외 시 request.notes에 기록).

### 7.5 publish-log.md

Append-only. 각 엔트리:

```markdown
## {ISO-8601}
- channel:
- action: confirm|publish|verify|fail
- result: ok|fail|cancel
- url:
- note:
```

---

## 8. 에이전트·스킬 매핑

| Agent ID | Definition | Skill | Primary output |
|----------|------------|-------|----------------|
| content-planner | agents/content-planner.md | content-plan | 01 plan |
| prompt-engineer | agents/prompt-engineer.md | blog-prompt-craft | 02 prompt |
| blog-writer | agents/blog-writer.md | blog-draft | 03 draft |
| seo-reviewer | agents/seo-reviewer.md | seo-audit | 04 audit |
| publisher | agents/publisher.md | blog-publish | 05 + output package |
| publish-runner | agents/publish-runner.md | blog-go-live | 06 + publish-log |
| (leader) | — | blogging-orchestrator / seo-blog-pipeline entry | 전체 조율 |

하위 스킬 references:

- `blog-prompt-craft/references/eupmd-template.md`
- `blog-go-live/references/{github,velog,tistory,naver,ux-checklist}.md`

---

## 9. 채널·게시 UX 계약

### 9.1 확인 게이트 (Normative)

게시 전 사용자에게 다음을 보여 주고 응답을 받는다.

- 제목, channel, visibility, slug  
- 3줄 미리보기  
- 동작 위험 고지 (push 등)  
- 선택지: `yes` | `edit` | `channel` | `cancel`

승인으로 인정: `yes`, `올려`, `게시해`, `진행`  
모호한 답은 재확인.

### 9.2 채널별 자동화 수준

| channel | automation | verified when |
|---------|------------|---------------|
| github | semi (commit/push after confirm) | file on branch + optional URL |
| velog | guided checklist | user URL or full checklist |
| tistory | guided | same |
| naver | guided (simplified body) | same |
| file | auto local | post.md exists |
| multi | sequential | per-channel results in log |

### 9.3 github 추가 규칙

- 기본 경로: `WORK_ROOT/posts/{slug}.md` (없으면 생성)
- Conventional commit: `feat(post): add {slug}`
- force push 금지
- push는 별도 승인 권장 (commit only vs commit+push)

---

## 10. 에이전트 실행 프로토콜

다른 로컬의 에이전트(호스트)가 이 스킬을 트리거했을 때 **반드시** 따를 순서.

```text
STEP A  Resolve SKILL_ROOT (directory of this skill)
STEP B  Read SPEC.md §1, §5–§7, §10–§11 + manifest.json
STEP C  Resolve BUNDLE:
          if SKILL_ROOT/bundle/skills/blogging-orchestrator/SKILL.md exists → use bundle
          else if SOURCE_REPO from bundle/SOURCE_REPO.txt or git root has .claude → use that
          else → ask user to run install (STOP)
STEP D  Read orchestrator skill; set WORK_ROOT
STEP E  Phase 0 context (_workspace)
STEP F  Execute phases; for each agent:
          1) Read agent md
          2) Read linked skill SKILL.md (+ references as needed)
          3) Write outputs to exact paths
STEP G  Confirm gate before go-live
STEP H  Final report per §5.4
```

### 10.1 서브에이전트 프롬프트 최소 템플릿

```text
You are {agent_id}. Read and obey:
- {path_to_agent_md}
- {path_to_skill_md}
Work root: {WORK_ROOT}
Inputs: {list paths}
Write output only to: {output path}
Do not delete _workspace.
```

### 10.2 부분 재실행 맵

| User says | Run |
|-----------|-----|
| 기획만 | planner |
| 프롬프트만 | prompt→…(depending on need) |
| 초안만 | writer→seo→package→confirm? |
| SEO만 | seo→… |
| 패키지/미리보기만 | publisher→confirm |
| 이어서 게시 / 지금 올려 | confirm→runner |
| 채널 변경 | update channel→publisher channels→confirm→runner |

---

## 11. 경로 해석 규칙

우선순위:

1. 사용자/request 가 지정한 `work_root`
2. 현재 세션 cwd (프로젝트 루트)
3. SOURCE_REPO (콘텐츠를 레포에 직접 쓸 때)

번들 경로:

```text
AGENT(id) = SKILL_ROOT/bundle/agents/{id}.md
           | SOURCE_REPO/.claude/agents/{id}.md
SKILL(name) = SKILL_ROOT/bundle/skills/{name}/SKILL.md
            | SOURCE_REPO/.claude/skills/{name}/SKILL.md
```

상대 경로로 파일을 쓸 때 기준은 항상 **WORK_ROOT**.

Windows 경로: 에이전트는 `/` 또는 `\` 모두 허용. 스크립트는 PowerShell 네이티브 사용.

---

## 12. 호스트 연동 매트릭스

| Host | 스킬 발견 경로 | 비고 |
|------|----------------|------|
| Claude Code | `~/.claude/skills/seo-blog-pipeline` 또는 project `.claude/skills` | CLAUDE.md 포인터 권장 |
| Grok Build | `~/.grok/skills/seo-blog-pipeline` | 세션 skills 목록 확인 |
| Codex | `~/.agents/skills` 또는 프로젝트 지침 | AGENTS.md에 포인터 가능 |
| Cursor | `.cursor` / user skills 관례 + project `.claude` | project copy 방식 권장 |
| Generic | SPEC을 시스템 프롬프트에 첨부 | bundle 경로 절대경로로 명시 |

호스트가 “스킬 자동 트리거”를 지원하지 않으면 사용자가 다음을 말하면 된다:

> `seo-blog-pipeline` 스펙 따라 `{topic}` 글로 `{channel}` 게시까지

---

## 13. 보안·안전

| 규칙 ID | 규칙 |
|---------|------|
| S1 | 게시/push 전 confirm gate 필수 |
| S2 | API 키·토큰·비밀번호를 산출물/로그에 기록 금지 |
| S3 | `.env` 커밋 금지 |
| S4 | git add 는 파이프라인 관련 파일만 |
| S5 | 외부 플랫폼 비밀번호 입력 요구 시 사용자 브라우저 수동 로그인만 안내 |
| S6 | 미확인 통계·인용 날조 금지 (blog-draft 스킬) |

---

## 14. 호환성·버전

### 14.1 SemVer

| 변경 | 버전 |
|------|------|
| 파일명·status 값·필수 스키마 변경 | MAJOR |
| 에이전트/채널/스킬 추가, 하위 호환 | MINOR |
| 문구·플레이북 교정 | PATCH |

### 14.2 manifest.version

설치본과 SOURCE_REPO 버전 불일치 시:

1. `manifest.json` version 비교
2. 사용자에게 업데이트 제안 (`install.ps1` 재실행)
3. 강제 실행 시 request.notes에 `bundle_stale: true`

### 14.3 앱(UI)과의 관계

원 레포의 `index.html` 프롬프트 생성기는 **선택적 UX 프론트**다.  
이 스킬은 앱 없이도 동작한다. 앱과 맞출 때는 `blog-prompt-craft` EUPMD 축을 공유한다.

---

## 15. 검증·수락 기준

### 15.1 설치 수락

- verify-install 스크립트 exit 0
- 6 agents + 7 skills 경로 해상도 성공

### 15.2 기능 수락 (스모크)

| ID | Prompt | Expect |
|----|--------|--------|
| T1 | file 채널, 짧은 팁 글 전체 | meta.status published, post.md 존재 |
| T2 | PREVIEW 후 cancel | status cancelled, output 유지 |
| T3 | “이어서 게시” only | Phase 5–6만, plan 재생성 없음 |
| T4 | SEO REDO 유도 후 수정 | 루프 ≤2, log 존재 |

### 15.3 회귀

단계 파일명·meta 필수키·confirm gate 삭제 PR은 거부.

---

## 16. 문제 해결

| 증상 | 조치 |
|------|------|
| 스킬이 안 붙음 | 호스트 재시작, 설치 경로 확인, description 트리거 문구로 재요청 |
| bundle 없음 | install 재실행 |
| 다른 프로젝트에 output이 안 생김 | WORK_ROOT=cwd 확인, 권한 확인 |
| github push 거부 | 인증, branch protection, commit-only로 재시도 |
| 네이버 포맷 깨짐 | channels/naver.md 섹션 단위 안내 |

---

## 17. 변경 관리

| Date | Version | Summary |
|------|---------|---------|
| 2026-07-24 | 1.0.0 | 레포 내 하네스 최초 |
| 2026-07-24 | 1.1.0 | 게시 UX + **portable skill SPEC/package** |

스펙 변경 시 반드시:

1. `manifest.json` version  
2. `SKILL.md` metadata.version  
3. 본 문서 §17 행 추가  
4. `CLAUDE.md` 변경 이력  
5. (가능하면) verify-install 통과  

---

## 부록 A — 한 줄 설치 (치트시트)

```powershell
git clone https://github.com/Reasonofmoon/darl-blog-template.git
cd darl-blog-template
.\skill\install.ps1 -Target all
# 새 세션에서: "seo-blog-pipeline으로 토익 팁 글 벨로그까지"
```

```bash
git clone https://github.com/Reasonofmoon/darl-blog-template.git
cd darl-blog-template
./skill/install.sh
```

## 부록 B — 최소 시스템 프롬프트 주입 (스킬 로더 없는 호스트)

```text
Follow the skill at {SKILL_ROOT}/SKILL.md and the normative spec {SKILL_ROOT}/SPEC.md.
Resolve bundle agents/skills per SPEC §11. Work in {WORK_ROOT}.
Never mark complete before publish status published|verified or explicit cancel.
```
