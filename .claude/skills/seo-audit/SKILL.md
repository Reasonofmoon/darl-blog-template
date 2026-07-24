---
name: seo-audit
description: "블로그 초안의 SEO·구조·검색 의도 정합성을 검수한다. SEO 리뷰, 메타/헤딩 검사, 품질 게이트, PASS/FIX/REDO 판정, 검수 다시, 감사 리포트 수정 요청 시 반드시 이 스킬을 사용한다. 초안을 처음부터 쓰는 작업에는 사용하지 않는다."
---

# SEO Audit Skill

플랜과 초안을 **교차 비교**하여 발행 가능 여부를 판정한다. "파일이 있다"는 통과 조건이 아니다.

## 절차

1. `01` 플랜, `03` 초안, (가능하면) `02` 프롬프트를 읽는다
2. 체크리스트를 항목별로 평가한다
3. Critical / Major / Minor로 이슈를 분류한다
4. Verdict를 정한다
5. blog-writer용 Rewrite Instructions를 우선순위 순으로 작성한다
6. `_workspace/04_seo-reviewer_audit.md`에 저장한다

## 판정 기준

| Verdict | 조건 |
|---------|------|
| PASS | Critical 0, Major ≤1 (또는 Major가 문서화만으로 해소) |
| FIX | Critical 0, Major ≥2 또는 부분 수정으로 해결 가능 |
| REDO | Critical ≥1 또는 검색 의도/주제 불일치 |

### Critical 예시

- primary keyword가 제목·본문 모두에서 사실상 부재
- 검색 의도와 본문 유형이 반대 (예: 비교 의도인데 개인 일기)
- 메타 설명 없음 + 제목 부실이 동시에 발생
- 플랜 주제와 본문 주제가 다름

### Major 예시

- H2 구조 붕괴, FAQ 누락(요청했는데 없음), CTA 누락
- 메타 설명 길이 과다/과소로 클릭 유도 실패 가능
- 키워드가 부자연스럽게 반복

### Minor 예시

- 문장 다듬기, 예시 추가 제안, 톤 미세 조정

## 교차 비교 표 (필수)

검수 시 아래 매핑을 문서에 남긴다:

| Plan field | Draft locus | Match? |
|------------|-------------|--------|
| primary keyword | title | Y/N |
| primary keyword | meta_description | Y/N |
| primary keyword | first 100 words | Y/N |
| outline H2s | body H2s | Y/N/Partial |
| search intent | body approach | Y/N |
| CTA | ending | Y/N |

## 점수

Score 0–100. 참고용이며 Verdict가 우선한다.

## 품질 기준

- Rewrite Instructions는 blog-writer가 바로 실행 가능한 명령형 문장
- 취향 코멘트를 Critical로 올리지 않는다
