---
name: blog-prompt-craft
description: "SEO 블로그용 EUPMD 구조화 프롬프트를 작성·수정한다. 프롬프트 생성, EUPMD 템플릿, ChatGPT/Claude에 붙여넣을 작성 지시문, 프롬프트만 다시, 프롬프트 개선·보완 요청 시 반드시 이 스킬을 사용한다. 본문 초안 작성 자체나 CMS 발행만 요청하면 사용하지 않는다."
---

# Blog Prompt Craft Skill

콘텐츠 플랜을 **AI에 바로 붙여넣는 작성 프롬프트**로 변환한다. 이 저장소 앱(`index.html` generatePrompt)과 같은 정보 축을 사용한다.

## 절차

1. `_workspace/01_content-planner_plan.md`를 읽는다
2. 상세 템플릿이 필요하면 `references/eupmd-template.md`를 읽는다
3. 아래 섹션 순서로 프롬프트를 조립한다
4. `_workspace/02_prompt-engineer_prompt.md`에 저장한다

## 프롬프트 필수 섹션

1. **기본 정보** — 주제, 키워드, 유형, 난이도, 독자, 길이
2. **글쓰기 스타일** — 톤
3. **글 구조** — Hook, 본문 H2, 결론, CTA
4. **SEO 요구** — 메타 제목(≤60자), 메타 설명(≤160자), H2/H3, (선택) FAQ, 내부링크 제안
5. **제약** — 금지 사항, 사실 날조 금지, 키워드 자연 배치
6. **출력 형식** — 마크다운, 제목 1개, 메타 필드

## SEO 수준

| Level | 포함 |
|-------|------|
| basic | 제목 + 메타 |
| standard | + 키워드 배치 + H2/H3 |
| advanced | + FAQ + 내부링크 제안 + 검색 의도 명시 |

플랜에 없으면 `standard`를 기본값으로 쓴다.

## 품질 기준

- 복붙만으로 모델이 글을 완성할 수 있어야 한다
- "잘 써줘" 같은 모호 지시만으로 끝내지 않는다
- Outline-only / SEO-only 추출 섹션을 파일 하단에 제공한다
