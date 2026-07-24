---
name: blogging-orchestrator
description: "SEO 블로그를 기획부터 실제 게시 완료까지 조율하는 오케스트레이터. 블로그 글 생성, 콘텐츠 파이프라인, 발행, 지금 올려, go-live, 네이버/벨로그/티스토리/깃허브 게시, 미리보기 확인 후 게시, 게시 검증, URL 기록, blogging 하네스 실행 요청 시 반드시 이 스킬을 사용한다. 후속 작업: 결과 수정, 부분 재실행, 프롬프트/초안/SEO/패키지만 다시, 이어서 게시, 채널 바꿔 다시 올려, 게시 실패 재시도, 이전 결과 개선·보완 시에도 반드시 이 스킬을 사용한다. 앱 UI 코드 리팩터만 요청하면 사용하지 않는다."
---

# Blogging Orchestrator

EdTech/SEO 블로그를 **기획 → 프롬프트 → 초안 → SEO 검수 → 패키지/미리보기 → 사용자 확인 → 실제 게시 → 검증**까지 이끄는 통합 스킬.

최종 성공 정의: `meta.status`가 **`published` 또는 `verified`** 이거나, 사용자가 명시적으로 `cancel` 한 상태.  
`packaged` 만으로 “완료”라고 보고하지 않는다.

## 실행 모드: 하이브리드

| Phase | 모드 | 이유 |
|-------|------|------|
| 0–1 준비 | 리더 단독 | 컨텍스트·채널·입력 |
| 2 콘텐츠 파이프라인 | 서브 에이전트 순차 | 산출물 의존 |
| 3 SEO 루프 | 서브 에이전트 생성-검증 | writer ⇄ reviewer |
| 4 패키지 | 서브 에이전트 | publisher |
| 5 확인 게이트 | **리더 ↔ 사용자** | 승인 없이 게시 금지 |
| 6 게시 실행 | 서브 에이전트 | publish-runner + blog-go-live |
| 7 정리 | 리더 단독 | URL·상태 보고 |

## 에이전트 구성

| 에이전트 | 정의 | 스킬 | 출력 |
|---------|------|------|------|
| content-planner | `.claude/agents/content-planner.md` | content-plan | `01_content-planner_plan.md` |
| prompt-engineer | `.claude/agents/prompt-engineer.md` | blog-prompt-craft | `02_prompt-engineer_prompt.md` |
| blog-writer | `.claude/agents/blog-writer.md` | blog-draft | `03_blog-writer_draft.md` |
| seo-reviewer | `.claude/agents/seo-reviewer.md` | seo-audit | `04_seo-reviewer_audit.md` |
| publisher | `.claude/agents/publisher.md` | blog-publish | `05_…` + `output/…/PREVIEW` |
| publish-runner | `.claude/agents/publish-runner.md` | blog-go-live | `06_…` + publish-log |

모든 Agent 호출에 `model: "opus"`를 명시한다.  
에이전트 정의 파일을 읽힌 뒤, 대응 스킬 `SKILL.md`를 읽히고 실행한다.

## 사용자 여정 (UX)

```
[주제 입력] → [채널 확인] → [초안 생성·검수]
    → [PREVIEW 제시] → [yes/edit/channel/cancel]
    → [채널별 게시] → [URL·성공 요약]
```

매 턴 사용자에게 보여줄 것: **현재 단계 · 한 줄 상태 · 다음 행동 1개**.

## 워크플로우

### Phase 0: 컨텍스트 확인

1. `_workspace/` 존재 여부
2. 모드:
   - 없음 → 초기 실행
   - 있음 + 부분 수정 → 해당 단계만
   - 있음 + 새 주제 → `_workspace_{timestamp}/`로 이동 후 초기 실행
   - 있음 + “이어서 게시/지금 올려” → Phase 5부터 (패키지 필요 시 4부터)

| 사용자 표현 | 재실행 |
|------------|--------|
| 기획/키워드만 | planner → (필요 시 전체) |
| 프롬프트만 | prompt → writer → seo → package → (confirm) |
| 초안만 | writer → seo → package → … |
| SEO만 | seo → (writer) → package → … |
| 패키지/미리보기만 | publisher → Phase 5 |
| 이어서 게시 / 지금 올려 | Phase 5–6 |
| 채널 바꿔 올려 | meta.channel 수정 → publisher channels 갱신 → Phase 5–6 |
| 게시 실패 재시도 | Phase 6 |

### Phase 1: 준비

1. 입력 분석: 주제, 언어, 유형, **채널**, **공개 범위**, 제약
2. 채널이 없으면 한 번 묻거나 기본 제안 (`github` 또는 `file`)을 request에 기록
3. `_workspace/00_input/request.md` 저장 — 아래 필드 포함:

```markdown
# Request
- topic:
- channel: github|velog|tistory|naver|file|multi
- visibility: public|unlisted|draft
- auto_publish_after_preview: false
- notes:
```

4. `auto_publish_after_preview: true`여도 **확인 카드 문구는 반드시 보여 준다**. 스킵 가능한 것은 “추가 질문”뿐, 승인 게이트는 스킵하지 않는다.  
   단, 사용자가 이번 메시지에서 채널+“확인 없이 바로 올려”를 명시하고 본문 초안이 이미 합의된 재게시인 경우에만 게이트를 축소할 수 있다(권장하지 않음).

### Phase 2: 콘텐츠 파이프라인

**실행 모드:** 서브 에이전트 순차

1. content-planner → `01_…_plan.md` (Target Channel 포함)
2. prompt-engineer → `02_…_prompt.md`
3. blog-writer → `03_…_draft.md`

### Phase 3: SEO 검수 루프

```
loop ≤2:
  seo-reviewer → 04 audit
  PASS → break
  FIX|REDO → blog-writer → continue
else → 사용자 에스컬레이션 (강제 게시 기본 금지)
```

### Phase 4: 패키지 + 미리보기

**실행 모드:** 서브 에이전트 `publisher` + `blog-publish`

산출물:

- `output/blog-{slug}/post.md`, `PREVIEW.md`, `channels/*`, `meta.json` (`status=packaged`)
- `_workspace/05_publisher_package.md`

리더는 사용자에게 PREVIEW 요약을 보여 주고 Phase 5로 간다.  
**여기서 종료하지 않는다** — 다음 CTA: “게시 확인에 답해 주세요”.

### Phase 5: 확인 게이트 (필수)

**실행 모드:** 리더 ↔ 사용자

1. `blog-go-live` 확인 카드 포맷으로 질문
2. 응답 분기:
   - `yes` / 올려 / 게시해 / 진행 → Phase 6, status=`awaiting_confirm`→`publishing`
   - `edit` → 수정 범위 확인 후 writer/seo/publisher 부분 재실행 → 다시 Phase 5
   - `channel` → 채널 변경, publisher가 channels·meta 갱신 → 다시 Phase 5
   - `cancel` → status=`cancelled`, 패키지 경로만 안내하고 종료

### Phase 6: 실제 게시

**실행 모드:** 서브 에이전트 `publish-runner` + `blog-go-live`  
채널 레퍼런스: `.claude/skills/blog-go-live/references/{channel}.md`

| channel | 행동 |
|---------|------|
| github | posts/ 작성 → commit 범위 재확인 → (승인 시) push → URL/경로 기록 |
| velog/tistory/naver | 체크리스트를 **한 번에 1~2 step** UX로 진행, URL 수집 |
| file | 로컬 패키지 완료를 published로 기록 |
| multi | 순차 실행, 채널별 log |

검증:

- URL 확보 또는 체크리스트 완료 → `verified` / `published`
- 실패 → `failed` + 재시도 CTA 1개

출력: `06_publish_runner_status.md`, `publish-log.md`, 갱신 `meta.json`

### Phase 7: 정리

1. `_workspace/` 보존
2. 사용자 보고 (3단):
   - **무엇:** 제목·키워드
   - **어디:** channel + status
   - **증거:** published_url 또는 로컬 경로
3. status가 packaged/awaiting_confirm이면 “아직 게시 전”을 명확히 표시
4. 피드백 한 줄 요청

## 데이터 흐름

```
request (channel)
  → 01 plan → 02 prompt → 03 draft ⇄ 04 audit
  → 05 package + PREVIEW + channels
  → [user confirm]
  → 06 go-live + publish-log
  → meta.status = published|verified
```

## 에러 핸들링

| 상황 | 전략 |
|------|------|
| 에이전트 실패 | 1회 재시도 → 누락 보고 |
| SEO REDO ×2 | 사용자 확인 전 게시 금지 |
| 승인 없음 | Phase 6 진입 금지 |
| push 실패 | failed + 로컬 커밋 여부 명시 |
| 가이드 채널 중도 이탈 | awaiting_confirm 유지, “이어서 게시” |
| 비밀정보 | log 금지 |

## 테스트 시나리오

### 정상 (github)

1. 주제 + channel=github
2. 파이프라인 PASS → PREVIEW
3. 사용자 yes → posts/ 작성 → commit 승인 → (선택) push
4. meta.status published/verified, publish-log 1건 이상

### 정상 (velog 가이드)

1. channel=velog → 패키지 → 확인 → step-by-step
2. 사용자 URL 전달 → verified

### 에러

1. PREVIEW 후 cancel → cancelled, output 유지
2. push 거절(네트워크) → failed, 재시도 CTA

### 부분 재실행

1. “이어서 벨로그에 올려” → Phase 5–6 only

## 트리거

**Should:** 블로그 써줘, 발행까지, 지금 올려, 네이버에 올려, 깃허브에 포스트 추가, 이어서 게시  
**Should NOT:** index.html CSS만, llm-service 버그 단독 수정

## 테스트 프롬프트

1. "토익 RC 팁 글 작성해서 벨로그에 올리기까지"
2. "깃허브 posts에 커밋만 (푸시 전 확인)"
3. "이미 패키지 있음. 티스토리로 채널 바꿔 이어서 게시"
