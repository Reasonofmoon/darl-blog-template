# SPEC: Blogging 콘텐츠 파이프라인 하네스

**날짜:** 2026-07-24  
**상태:** 구현  
**모드:** 신규 구축 (Phase 0 감사 완료 — 기존 하네스 없음)

## 목표

SEO 블로그 콘텐츠를 **기획 → 프롬프트 → 초안 → SEO 검수 → 발행 패키지**로 자동 생산하는 에이전트 팀을 구축한다.  
기존 앱(`darl-blog-template` / 정적 SEO 프롬프트 생성기)의 EUPMD·SEO·프리셋 개념과 정렬한다.

## 아키텍처

| 항목 | 선택 | 사유 |
|------|------|------|
| 실행 모드 | **하이브리드** | 순차 파이프라인 + SEO 생성-검증 루프 |
| 패턴 | 파이프라인 + 생성-검증 | 단계 산출물 의존 + 검수 실패 시 재작성 |
| 팀 크기 | 5 에이전트 | 기획/프롬프트/집필/SEO/발행 분리 |

```
content-planner → prompt-engineer → blog-writer ⇄ seo-reviewer
  → publisher (PREVIEW+channels) → [user confirm] → publish-runner (go-live)
```

## 에이전트

| 에이전트 | 역할 | 스킬 | 산출물 |
|---------|------|------|--------|
| content-planner | 주제·키워드·채널 기획 | content-plan | `01_content-planner_plan.md` |
| prompt-engineer | EUPMD SEO 프롬프트 | blog-prompt-craft | `02_prompt-engineer_prompt.md` |
| blog-writer | 본문 초안 | blog-draft | `03_blog-writer_draft.md` |
| seo-reviewer | SEO 검수 | seo-audit | `04_seo-reviewer_audit.md` |
| publisher | 패키지·PREVIEW·채널 자산 | blog-publish | `05_…` + `output/…` |
| publish-runner | 확인·실제 게시·검증 | blog-go-live | `06_…` + publish-log |

## 데이터 흐름

- 중간: `_workspace/{phase}_{agent}_{artifact}.md`
- 입력: `_workspace/00_input/request.md` (channel, visibility)
- 최종: `output/blog-{slug}/` (post, PREVIEW, channels, meta, publish-log)
- 성공 상태: `meta.status` ∈ {published, verified}

## 범위 밖

- 앱 UI 리팩터 / Next.js 이전
- 실제 CMS API 발행 (패키지 파일만)
- `.claude/commands/` 생성 금지

## 검증

- [x] agents/ 5 + skills/ 6 (오케스트레이터 포함)
- [x] CLAUDE.md 포인터
- [x] 오케스트레이터 Phase 0 컨텍스트 분기
- [x] 테스트 시나리오 정상 1 + 에러 1
- [x] 구조 검증 기록: `tasks/harness-verify-2026-07-24.md`
