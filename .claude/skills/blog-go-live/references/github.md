# GitHub / GitHub Pages 게시 플레이북

## 목표

글을 저장소에 커밋해 버전 관리하고, Pages가 켜져 있으면 공개 URL에 반영한다.

## 사전 확인

1. git status 깨끗한지 / 섞일 변경 있는지
2. 기본 브랜치 이름 (`main` 등)
3. 원격 `origin` 존재
4. 사용자 승인: **commit only** vs **commit + push**

## 권장 경로

```
posts/{slug}.md          # 발행용 본문 (권장, 콘텐츠 분리)
또는
output/blog-{slug}/post.md 를 posts/ 로 복사
```

프론트매터 예시:

```markdown
---
title: "{title}"
description: "{meta_description}"
date: {YYYY-MM-DD}
tags: [{keywords}]
slug: {slug}
---

{body}
```

## 실행 순서

1. `posts/` 디렉토리 없으면 생성
2. `posts/{slug}.md` 작성 (post.md Body + front matter)
3. 사용자 승인 확인 (commit / push 범위)
4. `git add` 대상 파일만 스테이징
5. Conventional commit: `feat(post): add {slug}`
6. push 승인 시에만 `git push`
7. Pages URL 후보 기록:
   - 사이트 루트 정책에 따라 다름
   - 레포가 도구 앱이면: 글 URL은 `posts/` raw 또는 별도 블로그 호스트
   - 사용자에게 실제 공개 URL 확인 요청

## UX 카피 예시

- “로컬에 `posts/{slug}.md`를 만들었습니다. **커밋만** 할까요, **푸시까지** 할까요?”
- 푸시 후: “원격 반영을 확인했습니다. 공개 URL을 알려주시면 verified로 기록합니다.”

## 주의

- force push 금지
- 비밀·API 키 파일 스테이징 금지
- 무관한 워킹트리 변경과 섞지 말 것
