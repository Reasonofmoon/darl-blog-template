# Blogging Harness 검증 기록 (Phase 6)

**날짜:** 2026-07-24

## 구조 검증

| 체크 | 결과 |
|------|------|
| agents/ 5개 정의 파일 | PASS |
| skills/ 6개 (오케스트레이터 포함) | PASS |
| SKILL.md 500줄 이내 | PASS (최대 121줄) |
| `.claude/commands/` 미생성 | PASS |
| CLAUDE.md 포인터 + 변경 이력 | PASS |
| 오케스트레이터 Phase 0 컨텍스트 분기 | PASS |
| model: opus 명시 (에이전트 frontmatter + 오케스트레이터) | PASS |
| 후속 키워드 description 포함 | PASS |

## 에이전트 ↔ 스킬 매핑

| Agent | Skill |
|-------|-------|
| content-planner | content-plan |
| prompt-engineer | blog-prompt-craft |
| blog-writer | blog-draft |
| seo-reviewer | seo-audit |
| publisher | blog-publish |
| (리더) | blogging-orchestrator |

## 트리거 검증 (수동 체크리스트)

### Should-trigger (blogging-orchestrator)

1. 블로그 글 기획부터 발행 패키지까지 돌려줘
2. SEO 블로그 파이프라인 실행
3. 토익 주제로 콘텐츠 생성해줘
4. 이전 블로그 결과 개선해줘
5. 프롬프트만 다시 만들어줘
6. SEO만 다시 검수해줘
7. 초안 보완해서 패키지 업데이트
8. blogging 하네스 재실행

### Should-NOT-trigger

1. index.html 버튼 색만 바꿔줘 (코드 작업)
2. llm-service CORS 에러 디버깅
3. GitHub Pages workflow 수정
4. Gemini 모델 목록 config.js 업데이트만
5. "PDF 합쳐줘" (다른 스킬 도메인)
6. 이 레포 git 커밋 메시지 추천만

### 스킬 near-miss

| 쿼리 | 기대 스킬 | 비기대 |
|------|----------|--------|
| 키워드 전략만 잡아줘 | content-plan | blog-draft |
| ChatGPT용 프롬프트만 | blog-prompt-craft | blog-publish |
| 메타 설명 길이가 괜찮은지 | seo-audit | content-plan |
| output 폴더로 묶어줘 | blog-publish | blog-draft |

## 드라이런 (논리)

```
request → planner → prompt → writer → reviewer
  reviewer PASS → publisher → output/
  reviewer FIX → writer → reviewer (≤2)
```

Dead link 없음: 각 Phase 출력이 다음 Phase 입력 경로와 일치.

## 실행 테스트 상태

- With-skill 실제 end-to-end 생성: **미실행** (구조 구축 단계)
- 사용자 첫 실행 시 테스트 프롬프트 권장:
  - `수능 영어 빈칸추론 전략, 교육형, 중급 — 파이프라인 전체 실행`
