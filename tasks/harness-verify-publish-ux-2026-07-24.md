# 검증: 실제 게시 UX 하네스

**날짜:** 2026-07-24

## 구조

| 항목 | 결과 |
|------|------|
| publish-runner agent | PASS |
| blog-go-live skill + 5 references | PASS |
| publisher/blog-publish PREVIEW·channels | PASS |
| planner Target Channel | PASS |
| orchestrator Phase 5–6 confirm→go-live | PASS |
| CLAUDE.md 이력 | PASS |
| commands 미생성 | PASS |

## 상태 머신

`packaged → preview_ready → awaiting_confirm → publishing → published → verified`  
(+ failed | cancelled)

## Should-trigger (go-live)

- 벨로그에 올려줘
- 지금 게시해
- 이어서 게시
- 깃허브에 커밋만
- 네이버로 채널 바꿔 올려

## Should-NOT

- CSS 수정만
- 패키지 파일 구조 설명만 (실행 없음) — 단순 질문이면 오케스트레이터 불필요 가능

## 남은 수동 E2E

- [ ] 샘플 글 + channel=file 전체
- [ ] channel=github commit-only (사용자 승인 포함)
- [ ] channel=velog 가이드 2 step UX
