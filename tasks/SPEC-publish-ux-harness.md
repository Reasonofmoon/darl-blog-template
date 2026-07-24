# SPEC: 실제 게시까지 UX 하네스 확장

**날짜:** 2026-07-24  
**상태:** 구현  
**선행:** blogging 콘텐츠 파이프라인 하네스

## 문제

기존 하네스는 `output/` 패키지에서 끝난다. 사용자는 **어디에·어떻게·확인 후·실제로 올리고·URL을 남기는지** 공백이 있다.

## 목표

콘텐츠 완성 후 **게시 완료(Published + URL/로그)** 까지의 UX를 하네스에 포함한다.

```
… → SEO PASS
  → 패키지 + 채널별 붙여넣기 자산
  → [미리보기] 사용자 확인 게이트
  → 채널별 게시 실행 (자동 가능 경로 / 가이드 경로)
  → 게시 검증 + publish-log
```

## UX 원칙

1. **채널을 늦게 숨기지 않는다** — Phase 1에서 목표 채널을 묻거나 기본값 제안
2. **미리보기 없이 올리지 않는다** — PREVIEW → 명시 승인
3. **되돌리기 어려운 동작 전 확인** — git push, 공개 게시
4. **채널별  thrift 자산** — 제목/본문/태그/메타를 플랫폼 형식으로 분리
5. **상태 머신** — `drafted → packaged → preview_ready → awaiting_confirm → publishing → published → verified` (또는 `failed`/`cancelled`)
6. **한 화면 요약** — 다음 할 일 1개만 CTA로 제시

## 채널 (1차)

| 채널 | 게시 방식 | 자동화 수준 |
|------|----------|------------|
| `github` | `posts/` 또는 `output/` 커밋 + (선택) push → Pages | 반자동 (커밋/푸시는 승인 후) |
| `velog` | 마크다운 붙여넣기 가이드 + 체크리스트 | 가이드 |
| `tistory` | HTML/텍스트 붙여넣기 가이드 | 가이드 |
| `naver` | 제목+본문 단계 가이드 (MD 제한 주의) | 가이드 |
| `file` | 로컬 패키지만 (기존) | 자동 |
| `multi` | 2개 이상 순차 | 혼합 |

## 신규/변경 구성요소

| 구분 | 이름 | 역할 |
|------|------|------|
| Agent | `publish-runner` | 확인 게이트, 채널 실행, 검증, 로그 |
| Skill | `blog-go-live` | 게시 UX 절차 + 채널 플레이북 |
| Skill | `blog-publish` 확장 | 채널별 자산·PREVIEW·상태 필드 |
| Agent | `publisher` 확장 | 패키지 + go-live 핸드오프 |
| Agent | `content-planner` | Target Channel 필드 |
| Orch | Phase 4–6 재설계 | package → confirm → go-live → verify |

## 산출물

```
output/blog-{slug}/
  post.md
  prompt.md
  seo-report.md
  meta.json          # status, channel, published_url
  PREVIEW.md         # 사용자 확인용 1페이지
  channels/
    github.md
    velog.md
    tistory.md
    naver.md
  publish-log.md     # 시도/결과/URL/시각
_workspace/
  05_publisher_package.md
  06_publish_runner_status.md
```

## 사용자 확인 게이트 (필수)

리더/publish-runner는 게시 전 사용자에게:

1. 제목 / 채널 / 공개 범위(공개·예약·비공개)
2. PREVIEW 요약 (3줄)
3. "이 내용으로 **지금** 게시할까요?" → yes / 수정 / 채널 변경 / 취소

승인 없이 push·외부 게시를 실행하지 않는다.

## 범위 밖

- 네이버/티스토리 비공식 API 스크래핑 자동화 (계정 보안 위험)
- 앱 UI 전면 개편 (하네스 우선; 앱 연동은 후속)

## 검증

- [ ] 상태 머신·확인 게이트 오케스트레이터에 명시
- [ ] 채널 플레이북 4종 + github
- [ ] publish-log 스키마
- [ ] CLAUDE.md 변경 이력
