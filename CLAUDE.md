# Spookfish / darl-blog-template

SEO 블로그 프롬프트 생성기 + AI 직접 생성 정적 웹앱.

## 스택

- Frontend: HTML / CSS / Vanilla JS (`index.html`, `config.js`, `llm-service.js`)
- Deploy: GitHub Pages (`.github/workflows/static.yml`)
- Storage: browser localStorage (API keys, history)

## 하네스: blogging

**목표:** SEO 블로그를 기획 → 프롬프트 → 초안 → SEO 검수 → 미리보기 확인 → **실제 게시** → URL/로그 검증까지 수행한다. 패키지 생성만으로 완료로 보지 않는다.

**트리거:** 블로그 글 생성, 콘텐츠 파이프라인, 발행/게시/지금 올려/go-live, 네이버·벨로그·티스토리·깃허브 업로드, 미리보기 후 게시, 이어서 게시, 채널 변경 재게시, 게시 실패 재시도, 부분 재실행·수정·보완 요청 시 `blogging-orchestrator` 스킬을 사용하라. 단순 코드 질문·UI 버그 수정만이면 직접 응답 가능.

**게시 UX 요약:**

1. 채널 확정 (github / velog / tistory / naver / file)
2. PREVIEW 제시
3. 사용자 명시 승인 (`yes` 등) — 승인 전 push·공개 게시 금지
4. 채널 플레이북 실행
5. `publish-log` + `meta.status` = published | verified

**이식(다른 로컬 스킬):** 정본 스펙은 `skill/SPEC.md`. 엔트리 스킬 `skill/SKILL.md` (`seo-blog-pipeline`). 설치: `skill/install.ps1` 또는 `skill/install.sh`.

**변경 이력:**

| 날짜 | 변경 내용 | 대상 | 사유 |
|------|----------|------|------|
| 2026-07-24 | 초기 구성 | agents×5, skills×6 | 콘텐츠 파이프라인 |
| 2026-07-24 | 실제 게시 UX 확장 | publish-runner, blog-go-live, orchestrator, publisher, planner | 패키지→확인→게시→검증 |
| 2026-07-24 | 포터블 스킬 패키지 | skill/SPEC.md, install scripts, manifest | 타 로컬·타 프로젝트 재사용 |

## 코드 작업 시

- API 키를 커밋하지 말 것
- 앱 프롬프트 로직 변경 시 `blog-prompt-craft` / EUPMD 레퍼런스와 개념 정렬을 검토할 것
- 게시 관련 자동화는 사용자 승인 게이트를 생략하지 말 것
- 하네스 계약 변경 시 `skill/SPEC.md` + `skill/manifest.json` version을 함께 갱신할 것
