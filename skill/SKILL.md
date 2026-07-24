---
name: seo-blog-pipeline
description: "SEO 블로그를 기획→프롬프트→초안→SEO 검수→미리보기 승인→실제 게시(github/velog/tistory/naver/file)→URL 검증까지 수행하는 이식 가능 파이프라인 스킬. 블로그 글 생성, 발행, 지금 올려, go-live, 이어서 게시, 채널 변경 재게시, 프롬프트만/SEO만 다시, blogging harness, seo-blog-pipeline 요청 시 반드시 이 스킬을 사용한다. 단순 코드 리팩터·CSS 수정만이면 사용하지 않는다. 설치/이식 방법은 skill/SPEC.md를 따른다."
metadata:
  version: "1.1.0"
  package: "seo-blog-pipeline"
  spec: "SPEC.md"
  manifest: "manifest.json"
---

# SEO Blog Pipeline — Portable Entry Skill

다른 로컬/다른 프로젝트에서도 동일 하네스를 쓰기 위한 **엔트리 스킬**이다.  
상세 계약·설치·스키마는 같은 디렉터리의 `SPEC.md`가 정본이다. 모호하면 **SPEC을 먼저 읽는다.**

## 즉시 로드 순서 (필수)

스킬 루트 = 이 `SKILL.md`가 있는 디렉터리 (`SKILL_ROOT`).

1. `Read {SKILL_ROOT}/SPEC.md` (최소 §1–§6, §10)
2. `Read {SKILL_ROOT}/manifest.json`
3. 오케스트레이터 본문:
   - 번들 설치본: `Read {SKILL_ROOT}/bundle/skills/blogging-orchestrator/SKILL.md`
   - 레포 원본(미번들): `Read {REPO}/.claude/skills/blogging-orchestrator/SKILL.md`
4. 이후 오케스트레이터 Phase 0부터 실행

`REPO`는 이 패키지가 포함된 git 루트이거나, 설치 스크립트가 기록한 `SOURCE_REPO`이다.

## 역할

- 사용자 요청을 **콘텐츠 생성** vs **이어서 게시** vs **부분 재실행**으로 분류
- `_workspace/` 컨텍스트 분기 후 에이전트·하위 스킬 체인 실행
- 성공 조건을 `meta.status ∈ {published, verified}` 또는 명시적 `cancelled`로 본다
- **패키지 생성만으로 완료 보고 금지**

## 에이전트 체인 (요약)

```
content-planner → prompt-engineer → blog-writer ⇄ seo-reviewer
  → publisher (PREVIEW + channels)
  → [user confirm]
  → publish-runner (go-live)
```

에이전트 정의·하위 스킬 경로는 `SPEC.md` §4, `manifest.json` 참조.

## 안전 규칙 (압축)

- 게시/ push 전 사용자 명시 승인 필수
- 비밀키·토큰을 publish-log에 기록 금지
- 무관한 git 변경과 커밋 섞지 말 것

## 작업 디렉터리

기본적으로 **현재 워크스페이스 루트**에 `_workspace/`, `output/`을 만든다.  
사용자가 다른 경로를 지정하면 그 경로를 루트로 사용하고 request.md에 기록한다.

## 설치 여부 확인

다음 중 하나면 설치됨:

- `{SKILL_ROOT}/bundle/skills/blogging-orchestrator/SKILL.md` 존재
- 또는 인접 레포 `.claude/skills/blogging-orchestrator/SKILL.md` 존재

둘 다 없으면 `SPEC.md` §3 설치 절차를 사용자에게 안내한 뒤 중단한다.
