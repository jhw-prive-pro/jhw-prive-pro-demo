# JHW Privé Pro 히어로 섹션 데모 (Claude Code 적용 가이드)

## 1. Claude Code 공식 스킬 설치 (Claude Code 내부에서 실행)
```text
/plugin marketplace add anthropics/skills
/plugin install example-skills@anthropic-agent-skills

/plugin marketplace add greensock/gsap-skills
/plugin install gsap-skills@gsap-skills
```

## 2. React 프로젝트 준비 (로컬 PC 터미널)
```bash
npm create vite@latest my-homepage -- --template react
cd my-homepage
npm install
npm install gsap @gsap/react
```

## 3. 컴포넌트 적용
- `HeroSection.jsx`를 `src/components/HeroSection.jsx`로 복사
- React Bits(https://reactbits.dev)에서 원하는 배경 효과(`Aurora`, `GridMotion` 등)를 복사해 `.hero-bg` 위치에 교체
- 아래 섹션은 애니메이션 없이 정적 글·사진만 유지

## 4. 선택한 디자인 시스템
- **글꼴**: `Space Grotesk`(영문/숫자) + `Noto Sans KR`(국문)
- **색상**: 다크 그라파이트 `#0B0F14` · 화이트 `#F4F6F8` · 스틸 슬레이트 `#94A3B8` · 프리시전 블루 `#38BDF8`
