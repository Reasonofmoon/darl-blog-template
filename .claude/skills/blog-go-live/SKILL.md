---
name: blog-go-live
description: "블로그를 실제로 게시하는 UX를 수행한다. 미리보기 확인 게이트, 채널 선택(github/velog/tistory/naver/file), 승인 후 게시 실행, URL 검증, publish-log 기록, 게시 실패 재시도, 지금 올려, go-live, 발행 확인 요청 시 반드시 이 스킬을 사용한다. 초안만 쓰거나 SEO 점수만 매길 때는 사용하지 않는다. 패키징만 필요하면 blog-publish를 사용한다."
---

# Blog Go-Live Skill

패키지가 끝난 글을 **사용자가 게시를 체감하는 순간**까지 이끈다. “파일 생성됨”은 중간 상태일 뿐이다.

## 언제 쓰는가

- “지금 올려”, “네이버에 발행”, “깃허브에 푸시해서 공개”
- 패키지 이후 확인·게시·검증
- 게시 실패 후 재시도

## UX 흐름 (필수 순서)

```
1. Load package + PREVIEW
2. Resolve channel (입력 또는 질문)
3. Show confirm card (제목·채널·공개범위·3줄 요약·위험 고지)
4. Wait for explicit yes | edit | change_channel | cancel
5. Execute channel playbook
6. Verify (URL or checklist complete)
7. Write publish-log + update meta.status
8. Single next-CTA if not done
```

## 확인 게이트 카드 (사용자에게 그대로 보여 줄 포맷)

```markdown
## 게시 확인

| 항목 | 값 |
|------|-----|
| 제목 | {title} |
| 채널 | {channel} |
| 공개 | public / unlisted / draft |
| slug | {slug} |

### 미리보기 (3줄)
1. …
2. …
3. …

### 이 동작의 의미
- github: 저장소에 커밋(·푸시)될 수 있음
- velog/tistory/naver: 단계 안내 후 사용자가 최종 클릭

**이 내용으로 지금 게시할까요?**
- `yes` — 게시 진행
- `edit` — 수정할 부분 알려 주세요
- `channel` — 채널 변경
- `cancel` — 중단 (패키지는 유지)
```

승인 문구가 모호하면(`ㅇㅇ`, `ㄱㄱ`) 한 번 더 확인한다. `yes` / `올려` / `게시해` / `진행` 만 승인으로 본다.

## 채널 라우팅

상세 플레이북은 필요할 때만 로드한다:

| channel | reference |
|---------|-----------|
| github | [references/github.md](references/github.md) |
| velog | [references/velog.md](references/velog.md) |
| tistory | [references/tistory.md](references/tistory.md) |
| naver | [references/naver.md](references/naver.md) |
| file | 패키지 경로만 안내하고 `published` = 로컬 완료로 기록 |
| multi | 채널 목록 순차 실행, 로그에 채널별 결과 |

채널 미지정이면 기본 제안 순서: `github` (이 레포 Pages 연동) → 아니면 사용자 습관 질문 1회.

## 상태 기록

### meta.json 추가/갱신 필드

```json
{
  "status": "awaiting_confirm",
  "channel": "velog",
  "visibility": "public",
  "published_url": null,
  "published_at": null,
  "last_error": null
}
```

### publish-log.md (append)

```markdown
## {ISO-8601}
- channel: velog
- action: confirm|publish|verify|fail
- result: ok|fail|cancel
- url: …
- note: …
```

### 06_publish_runner_status.md

```markdown
# Publish Status
- slug:
- status:
- channel:
- checklist_progress: 2/5
- next_cta: "벨로그 에디터에 Body 붙여넣고 발행 클릭"
- published_url:
```

## 검증 기준

| 채널 | verified 조건 |
|------|----------------|
| github | 대상 경로 파일 존재 + (push 시) remote 반영 확인 또는 사용자 확인 URL |
| velog/tistory/naver | 사용자가 공개 URL 제공 또는 체크리스트 전 항목 완료 선언 |
| file | `output/blog-{slug}/post.md` 존재 |

URL을 받으면 meta·log에 저장하고 status=`verified`.

## 실패·수정 UX

- `edit` → 수정 포인트를 리더에게 반환 (writer/seo/publisher 중 어디인지 추천)
- 게시 중 실패 → status=`failed`, `last_error`, **재시도 CTA 1개**
- 사용자 이탈 → status 유지, 다음에 “이어서 게시”로 Phase 0 부분 재실행

## 품질 기준

- 사용자 메시지에 파일 경로 나열만 하고 끝내지 않는다
- 항상 **현재 상태 + 다음 한 행동**을 포함한다
- 비밀(토큰, 비밀번호)을 log에 쓰지 않는다
