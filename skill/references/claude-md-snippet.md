# CLAUDE.md / AGENTS.md 포인터 스니펫

다른 프로젝트에 하네스를 복사한 뒤 아래를 `CLAUDE.md` 또는 `AGENTS.md`에 붙인다.

```markdown
## 하네스: seo-blog-pipeline

**목표:** SEO 블로그 기획 → 프롬프트 → 초안 → SEO 검수 → 미리보기 승인 → 실제 게시 → 검증

**트리거:** 블로그 글 생성, 발행, 지금 올려, go-live, 네이버/벨로그/티스토리/깃허브 게시,
이어서 게시, 채널 변경 재게시, 부분 재실행 요청 시 `blogging-orchestrator` 또는
글로벌 스킬 `seo-blog-pipeline`을 사용하라.

**정본 스펙 (다른 로컬 이식):**
- 프로젝트: `.claude/skills/blogging-orchestrator/SKILL.md`
- 글로벌: `~/.claude/skills/seo-blog-pipeline/SPEC.md` (또는 `.agents` / `.grok` 동등 경로)

**안전:** 게시·git push 전 사용자 명시 승인 필수. 패키지 생성만으로 완료 보고 금지.
```
