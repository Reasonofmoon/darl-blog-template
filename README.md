# SEO 블로그 프롬프트 생성기 + AI 자동 생성

SEO에 최적화된 블로그 글을 위한 프롬프트를 생성하고, 최신 AI 모델을 사용하여 직접 블로그 콘텐츠를 생성하는 올인원 시스템입니다.

## ✨ 주요 기능

### 1. **프롬프트 생성기**
- EUPMD 템플릿 기반 구조화된 프롬프트 생성
- SEO 최적화 요소 자동 포함
- 다양한 콘텐츠 유형 지원 (교육, 팁, 리뷰, 스토리 등)
- 빠른 프리셋 (문법, 시험, 회화, 팁, 리뷰, 뉴스)

### 2. **AI 직접 생성** ⚡ NEW!
- 버튼 클릭 한 번으로 완성된 블로그 글 생성
- 최신 AI 모델 지원 (2026-07 기준, `config.js`):
  - **Google Gemini** (3.6 Flash, 3.5 Flash / Flash-Lite, 3.1 Pro Preview, 2.5 Pro/Flash)
  - **OpenAI** (GPT-5.6 Sol / Terra / Luna)
  - **Anthropic Claude** (Sonnet 5, Haiku 4.5, Opus 4.8, Fable 5)
- 실시간 진행 상황 표시
- 토큰 사용량 및 비용 추적

### 3. **API 키 관리**
- 브라우저 로컬 저장 (외부 전송 없음)
- API 키 테스트 기능
- 다중 제공자 지원

## 🧩 에이전트 스킬로 쓰기 (다른 로컬)

이 저장소는 브라우저 앱 외에 **SEO 블로그 기획→작성→게시 파이프라인 하네스**를 포함합니다.  
다른 PC·다른 프로젝트에서 에이전트 스킬로 설치할 수 있습니다.

| 항목 | 경로 |
|------|------|
| **정본 스펙 (필독)** | [`skill/SPEC.md`](./skill/SPEC.md) |
| 엔트리 스킬 | [`skill/SKILL.md`](./skill/SKILL.md) (`seo-blog-pipeline`) |
| 매니페스트 | [`skill/manifest.json`](./skill/manifest.json) |
| 레포 내 하네스 | [`.claude/`](./.claude/) |

**Windows**

```powershell
git clone https://github.com/Reasonofmoon/darl-blog-template.git
cd darl-blog-template
.\skill\install.ps1 -Target all
# 특정 프로젝트에 하네스만 복사:
# .\skill\install.ps1 -ProjectPath C:\work\my-blog
```

**macOS / Linux**

```bash
git clone https://github.com/Reasonofmoon/darl-blog-template.git
cd darl-blog-template
chmod +x skill/install.sh skill/scripts/verify-install.sh
./skill/install.sh
```

설치 후 에이전트에게 예:

> `seo-blog-pipeline`으로 토익 RC 팁 글 써서 벨로그 게시까지

상세 계약·스키마·호스트 연동·상태 머신은 **`skill/SPEC.md`** 를 따릅니다.

---

## 🚀 시작하기

### 온라인에서 바로 사용
**GitHub Pages에서 바로 사용**: [https://reasonofmoon.github.io/darl-blog-template/](https://reasonofmoon.github.io/darl-blog-template/)

별도의 설치 없이 바로 사용할 수 있습니다!

### 필요 사항
- 모던 웹 브라우저 (Chrome, Firefox, Edge, Safari)
- AI 모델 API 키 (선택사항 - 직접 생성 기능 사용 시)

### 로컬 설치 (선택사항)

#### 방법 1: GitHub에서 다운로드
1. 이 저장소를 다운로드하거나 클론:
   ```bash
   git clone https://github.com/Reasonofmoon/darl-blog-template.git
   cd darl-blog-template
   ```
2. `index.html` 파일을 브라우저에서 열기

#### 방법 2: 필수 파일만 다운로드
1. 파일 다운로드:
   - `index.html`
   - `config.js`
   - `llm-service.js`

2. `index.html` 파일을 브라우저에서 열기

### API 키 설정 (선택사항)

AI로 블로그를 직접 생성하려면 API 키가 필요합니다:

#### 1. Google Gemini (추천 - Free tier 제공)
- [Google AI Studio](https://aistudio.google.com/apikey)에서 API 키 발급
- 기본 추천: **Gemini 3.6 Flash** (Free tier 사용 가능, 속도·품질 균형)
- 기타: Gemini 3.5 Flash / Flash-Lite, Gemini 2.5 Pro

#### 2. OpenAI
- [OpenAI Platform](https://platform.openai.com/api-keys)에서 API 키 발급
- 모델: GPT-5.6 Sol (고성능), Terra (균형), Luna (저비용)
- 비용: 사용량에 따라 과금

#### 3. Anthropic Claude
- [Anthropic Console](https://console.anthropic.com/)에서 API 키 발급
- 모델: Claude Sonnet 5, Haiku 4.5, Opus 4.8, Fable 5
- 비용: 사용량에 따라 과금

## 📖 사용 방법

### 두 가지 사용 모드

이 시스템은 두 가지 방식으로 사용할 수 있습니다:

#### 모드 1: 프롬프트 생성 + 외부 AI 사용 (API 키 불필요)
- 프롬프트만 생성하고 ChatGPT/Claude 등에 복사해서 사용
- API 키 설정 필요 없음
- 완전 무료

#### 모드 2: 직접 AI 생성 (API 키 필요)
- 자신의 API 키로 블로그 자동 생성
- 버튼 클릭 한 번으로 완성
- 무료 모델(Gemini) 또는 유료 모델 선택 가능

---

### 모드 1: 프롬프트만 생성하기 (API 키 불필요)
1. 좌측 패널에서 블로그 주제와 설정 입력
2. "프롬프트 생성" 버튼 클릭
3. 우측에 생성된 프롬프트 확인
4. "프롬프트 복사" 버튼으로 복사
5. ChatGPT, Claude, Gemini 등의 AI 서비스에 붙여넣기

### 모드 2: AI로 직접 생성하기 (자신의 API 키 사용)
1. 좌측 하단 ⚙️ 버튼 클릭하여 설정 열기
2. API 키 입력 및 원하는 모델 선택
3. "설정 저장" 클릭
4. 주제와 설정 입력 후 "AI로 블로그 생성" 버튼 클릭
5. 자동으로 완성된 블로그 글이 생성됩니다!

## 💰 비용 정보

요금은 제공자 **Paid tier 표준 단가** 기준 (2026-07, 공식 문서).  
Gemini 다수 모델은 **Free tier**에서 제한된 사용이 가능합니다. 최신 단가는 각사 가격 페이지를 확인하세요.

### 추천 기본값
- **기본 모델**: Gemini 3.6 Flash (`config.js` `defaultModel`)
- **저비용**: Gemini 3.5 Flash-Lite / GPT-5.6 Luna / Claude Haiku 4.5
- **고품질**: Gemini 3.1 Pro Preview / GPT-5.6 Sol / Claude Opus 4.8 · Fable 5

### 모델 단가 (Input / Output, $/1M tokens)

| 모델 | Input | Output | 비고 |
|------|------:|-------:|------|
| Gemini 3.6 Flash | $1.50 | $7.50 | Free tier 있음 · 기본 추천 |
| Gemini 3.5 Flash | $1.50 | $9.00 | Free tier 있음 |
| Gemini 3.5 Flash-Lite | $0.30 | $2.50 | 고처리량·저비용 |
| Gemini 3.1 Pro Preview | $2.00 | $12.00 | ≤200k 프롬프트 기준 · Paid |
| Gemini 2.5 Pro | $1.25 | $10.00 | ≤200k 프롬프트 기준 |
| Gemini 2.5 Flash | $0.30 | $2.50 | 2.5 세대 가성비 |
| GPT-5.6 Sol | $5.00 | $30.00 | OpenAI 플래그십 |
| GPT-5.6 Terra | $2.50 | $15.00 | 성능·비용 균형 |
| GPT-5.6 Luna | $1.00 | $6.00 | 비용 민감 워크로드 |
| Claude Sonnet 5 | $3.00 | $15.00 | 속도·지능 균형 (도입가 기간 있을 수 있음) |
| Claude Haiku 4.5 | $1.00 | $5.00 | 가장 빠른 Claude |
| Claude Opus 4.8 | $5.00 | $25.00 | 복잡한 작업 |
| Claude Fable 5 | $10.00 | $50.00 | 최고 성능 라인 |

*평균 블로그 1편 비용은 길이·모델에 따라 대략 $0.001–$0.05 수준일 수 있습니다. 앱의 비용 추정 UI를 참고하세요.*

**제거된 레거시 (더 이상 카탈로그에 없음):** Gemini 1.5 / 2.0 exp, GPT-4 Turbo / 4o, Claude 3.x 등.

## 🎯 주요 활용 시나리오

### 1. 교육 블로거
```
- 주제: "현재완료 시제 완벽 정리"
- 유형: 교육/강좌형
- 프리셋: 문법 강좌
→ 학생들이 이해하기 쉬운 구조화된 문법 설명 생성
```

### 2. 시험 준비 컨텐츠
```
- 주제: "토익 파트5 고득점 전략"
- 유형: 팁/가이드형
- 프리셋: 시험 대비
→ 실전 팁과 예시가 포함된 시험 대비 가이드 생성
```

### 3. 리뷰 블로그
```
- 주제: "영어 교재 비교 분석"
- 유형: 리뷰/분석형
- 프리셋: 교재 리뷰
→ 객관적 비교와 장단점 분석 포함 리뷰 생성
```

## 🔒 보안 및 개인정보

- ✅ API 키는 브라우저의 로컬 저장소에만 저장
- ✅ 키는 선택한 AI 서비스로만 직접 전송
- ✅ 제3자 서버를 거치지 않음
- ✅ 생성 히스토리는 로컬에만 저장 (최근 50개)

## 🛠️ 기술 스택

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **API Integration**: 
  - Google Generative AI API
  - OpenAI API
  - Anthropic Claude API
- **Storage**: Browser LocalStorage

## 📝 지원하는 콘텐츠 유형

1. **교육/강좌형** - 체계적인 학습 콘텐츠
2. **팁/가이드형** - 실용적인 노하우 공유
3. **리뷰/분석형** - 객관적 평가 및 비교
4. **스토리/사례형** - 경험 기반 스토리텔링
5. **뉴스/트렌드형** - 최신 정보 및 트렌드
6. **비교/추천형** - 선택 가이드 및 추천

## 🎨 커스터마이징

### 톤 & 스타일
- 🤝 친근한
- 💼 전문적
- 😄 유머러스
- 📖 스토리텔링
- 🎯 실용적

### SEO 최적화 옵션
- 메타 제목/설명
- H2/H3 구조
- FAQ 섹션
- 내부 링크 제안

## 🔄 업데이트 로그

### v2.1 (2026-07-24)
- 🤖 AI 모델 카탈로그 전면 갱신 (Gemini 3.x / GPT-5.6 / Claude 4–5 세대)
- 🧹 레거시 모델 제거 (Gemini 1.5·2.0 exp, GPT-4o/Turbo, Claude 3.x)
- 📌 기본 모델: `gemini-3.6-flash`
- ♻️ localStorage에 남은 구 모델 ID 자동 폴백
- 📚 README / QUICKSTART 비용·추천 모델 문서 동기화

### v2.0 (2025-11-25)
- ✨ AI 직접 생성 기능 추가
- 🤖 멀티 프로바이더 모델 지원
- 💰 실시간 비용 추정 기능
- 📊 토큰 사용량 추적
- ⚙️ 설정 UI 및 API 키 관리
- 🔐 API 키 테스트 기능
- 📜 생성 히스토리 저장

### v1.0
- 📝 프롬프트 생성 기능
- 🎯 SEO 최적화 템플릿
- ⚡ 빠른 프리셋

## 📞 문의 및 피드백

이슈나 개선 제안이 있으시면 GitHub Issues를 통해 알려주세요!

## 📄 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

---

**Made with ❤️ for Bloggers and Content Creators**
