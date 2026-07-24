---
name: blog-publish
description: "검수 통과 초안을 게시 직전 패키지·PREVIEW·채널별 붙여넣기 자산으로 묶는다. 패키징, 미리보기 생성, channels 폴더, meta status=packaged, 발행 준비 요청 시 반드시 이 스킬을 사용한다. 실제 게시·푸시·확인 게이트는 blog-go-live를 사용한다. SEO 채점만 할 때는 사용하지 않는다."
---

# Blog Publish Skill

**게시 직전 자산**을 만든다. go-live(실제 게시)와 책임을 분리한다.

## 사전 조건

- audit Verdict = PASS 또는 리더 조건부 승인
- REDO면 중단

## 절차

1. plan/request에서 `Target Channel`·visibility를 읽는다
2. slug 생성
3. `output/blog-{slug}/` 구성
4. 공통 파일 기록: post.md, prompt.md, seo-report.md, meta.json
5. **PREVIEW.md** 작성 (아래 템플릿)
6. **channels/** 자산 작성 (목표 채널 필수)
7. `05_publisher_package.md`에 인덱스 + publish-runner 핸드오프 작성
8. meta.status = `packaged` (이어서 runner가 `preview_ready`로 올릴 수 있음)

## PREVIEW.md 템플릿

```markdown
# Preview — {title}

- channel: {channel}
- visibility: public|unlisted|draft
- slug: {slug}
- seo_score: {n}
- verdict: PASS

## 한 줄 요약
{one liner}

## 독자가 얻는 것
- …

## 본문 미리보기 (앞 400자)
…

## 메타
- meta_title:
- meta_description:
- tags:

## 게시 시 주의
- …
```

## channels 자산

각 파일은 **그 플랫폼 에디터에 순서대로 붙여넣을 블록**만 담는다.

### channels/velog.md
제목 / 태그 / 본문 MD / 설명

### channels/tistory.md
제목 / 태그 / 본문 / SEO 설명

### channels/naver.md
제목 / 섹션별 본문(단순 텍스트) / 태그

### channels/github.md
`posts/{slug}.md`에 넣을 front matter + body 전체

## meta.json 스키마

```json
{
  "slug": "string",
  "title": "string",
  "meta_title": "string",
  "meta_description": "string",
  "primary_keyword": "string",
  "secondary_keywords": [],
  "language": "ko",
  "content_type": "tips",
  "cta": "string",
  "verdict": "PASS",
  "seo_score": 0,
  "status": "packaged",
  "channel": "velog",
  "visibility": "public",
  "published_url": null,
  "published_at": null,
  "last_error": null,
  "created_at": "ISO-8601"
}
```

## 05 핸드오프 필수 문구

```markdown
## Hand-off to publish-runner
- preview: output/blog-{slug}/PREVIEW.md
- channel: {channel}
- next: 확인 게이트 카드 제시 후 승인 대기
```

## 품질 기준

- PREVIEW만 읽어도 올릴지 결정할 수 있어야 한다
- channels 파일이 “설명문 장문”이 아니라 **복붙 블록** 중심이어야 한다
