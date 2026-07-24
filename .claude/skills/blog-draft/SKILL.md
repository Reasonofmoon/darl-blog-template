---
name: blog-draft
description: "구조화 프롬프트를 바탕으로 SEO 블로그 본문 초안을 작성·재작성한다. 블로그 초안, 본문 작성, 글 다시 쓰기, 검수 피드백 반영 수정, 드래프트 보완 요청 시 반드시 이 스킬을 사용한다. 키워드 기획만 하거나 발행 파일 패키징만 할 때는 사용하지 않는다."
---

# Blog Draft Skill

프롬프트를 **완성 초안 마크다운**으로 변환한다. 창작 자유보다 프롬프트 충실도가 우선이다.

## 절차

1. `_workspace/02_prompt-engineer_prompt.md`를 읽는다
2. 재작성 루프면 `_workspace/04_seo-reviewer_audit.md`의 Rewrite Instructions를 읽는다
3. 본문을 작성한다
4. 메타 필드(title, meta_description, primary_keyword, word_count_estimate)를 채운다
5. `_workspace/03_blog-writer_draft.md`에 저장한다

## 작성 규칙

- 프롬프트의 H2 구조를 기본으로 따른다. 생략 시 사유를 본문 주석이 아닌 작업 메모로만 남긴다
- 문단은 모바일 가독성을 위해 짧게 유지한다
- 교육 글: 개념 → 예시 → 적용 순서
- 미확인 수치·연구 인용을 생성하지 않는다
- 키워드 밀도보다 자연스러움을 우선한다

## 재작성 규칙

- FIX: 지적된 섹션만 수정. 전체 톤 재작성 금지
- REDO: 구조부터 다시 쓰되 플랜 키워드·의도는 유지
- 동일 파이프라인에서 재작성은 최대 2회

## 출력 템플릿

```markdown
# {제목}

## Meta
- title:
- meta_description:
- primary_keyword:
- word_count_estimate:

## Body
...
```

## 품질 기준

- 제목·메타·본문 도입에 primary keyword 관련 표현이 나타날 것
- 결론에 takeaway 또는 CTA가 있을 것
