# EUPMD-style Blog Prompt Template

이 프로젝트 앱의 프롬프트 생성 로직과 정렬된 템플릿이다. 필요 시 prompt-engineer가 로드한다.

## Skeleton

```markdown
# 블로그 글 작성 요청

## 기본 정보
- 주제: {topic}
- 타겟 키워드: {keywords}
- 콘텐츠 유형: {contentType}
- 난이도: {difficulty}
- 타겟 독자: {audience}
- 글 길이: {length}

## 글쓰기 스타일
{tone} 톤으로 작성한다.

## 글 구조 요청
### 1. 도입부 (Hook)
- 독자 관심을 끄는 시작
- 주제의 중요성/문제 제기

### 2. 본문
- 아래 H2 구조를 따른다:
{outline}

### 3. 결론
- 핵심 요약
- 실행 가능한 takeaway

### 4. CTA
{cta}

## SEO 요구사항
- SEO 최적화된 메타 제목 (60자 이내, primary keyword 포함)
- 메타 설명 (160자 이내)
- H2/H3에 키워드를 자연스럽게 포함
- (선택) FAQ 3~5개
- (선택) 내부 링크 삽입 위치 제안

## 추가 지시
{additionalInstructions}

## 참고 자료
{referenceData}

## 출력 형식
1. 제목
2. 메타 제목 / 메타 설명
3. 마크다운 본문
```

## Content type labels (ko)

- educational → 교육/강좌형
- tips → 팁/가이드형
- review → 리뷰/분석형
- story → 스토리/사례형
- news → 뉴스/트렌드형
- comparison → 비교/추천형
