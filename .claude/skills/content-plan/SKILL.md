---
name: content-plan
description: "블로그 콘텐츠 기획을 수행한다. 주제, 검색 의도, 1·2차 키워드, 콘텐츠 유형, 독자, 톤, 아웃라인, CTA를 확정한다. 토픽 기획, 키워드 전략, 콘텐츠 플랜, 블로그 주제를 잡아달라는 요청, 기획만 다시, 플랜 수정·보완 시 반드시 이 스킬을 사용한다. 본문 집필이나 SEO 점수 채점만 요청하면 사용하지 않는다."
---

# Content Plan Skill

블로그 글을 쓰기 전 **실행 가능한 콘텐츠 스펙**을 만든다. 이후 프롬프트·집필 단계가 재해석할 여지를 줄이기 위함이다.

## 언제 쓰는가

- 새 블로그 주제 기획
- 기존 플랜 수정/키워드 교체
- 교육 콘텐츠의 학습 목표 정의

## 절차

1. 사용자 요청에서 주제·금지 사항·플랫폼·언어를 추출한다
2. 검색 의도(정보형/비교형/실행형)를 하나 고른다
3. primary keyword 1개 + secondary 2~5개를 정한다
4. 유형을 고른다: educational | tips | review | story | news | comparison
5. difficulty / audience / length / tone을 확정한다
6. **Target Channel**과 **Visibility**를 확정한다  
   - 사용자가 안 정했으면 1회 질문하거나, 레포 맥락상 `github` 또는 `file`을 기본 제안하고 Notes에 표기  
   - 채널: github | velog | tistory | naver | file | multi
7. H2 아웃라인 4~8개를 잡는다
8. CTA와 성공 기준을 적는다
9. `_workspace/01_content-planner_plan.md`에 저장한다

## 교육 콘텐츠 규칙

영어 교육·시험·문법 주제면:
- Learning Goals 1~3개 필수
- 예문/대비표/체크리스트 중 최소 1종을 Outline에 배치
- 앱 프리셋 매핑: 문법 강좌 | 시험 대비 | 회화 학습 | 학습 팁 | 교재 리뷰 | 교육 뉴스

## 출력 템플릿

```markdown
# Content Plan

## Topic
## Search Intent
## Primary Keyword
## Secondary Keywords
## Content Type
## Difficulty
## Audience
## Length
## Tone
## Target Channel
## Visibility
## Learning Goals
## Outline (H2)
## CTA
## Success Criteria
## Notes / Open Questions
```

## 품질 기준

- 다른 사람이 이 플랜만 보고 같은 글을 쓸 수 있어야 한다
- Open Questions가 3개를 넘으면 가정을 명시하고 진행한다
