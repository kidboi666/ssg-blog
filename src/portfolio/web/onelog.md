> 하루 한 문장씩 - 당신의 감정을 기록하세요.

## 프로젝트 개요

<div class="profile-grid">

### Overview

- 하루한줄은 사용자가 하루의 감정을 한 줄로 표현하거나 긴 글로 기록할 수 있는 서비스입니다.

</div>

---

<div class="profile-grid">

### Development Period

- 2024.9 - 2024.12 (3개월)
- 2025.10 Feature-Sliced Design 구조로 재구성

</div>

---

<div class="profile-grid">

### Project Link

- https://onelog-nine.vercel.app/

</div>

<div class="profile-grid">

### Github Link

- https://github.com/log-mind-365/onelog

</div>

## 개발 방식

<div class="profile-grid profile-grid-image">

<img src='/images/portfolio/onelog/planning.png' alt='개발 방식 이미지' width="400" height="400" loading="lazy" class="rounded-lg shadow-sm" />

<div>

### Planning
- 포트폴리오 목적의 프로젝트로, 과도한 복잡성을 피하고 핵심 기능에 집중
- 사용자 경험 중심의 간결한 설계
- FSD 원칙을 유지하면서도 프로젝트 규모에 맞는 적절한 복잡도 유지

</div>

</div>

---

<div class="profile-grid profile-grid-image">

<img src='/images/portfolio/onelog/components.png' alt="shadcnui 컴포넌트들 이미지" width="400" height="400" loading="lazy" class="rounded-lg shadow-sm" />

<div>

### Design
- shadcn/ui 라이브러리를 기반으로 모던하고 일관된 UI/UX 구축

</div>

</div>

---

<div class="profile-grid profile-grid-image">

<img src='/images/portfolio/onelog/onelog_erd.png' alt='백엔드 ERD 이미지' width="400" height="400" loading="lazy" class="rounded-lg shadow-sm" />

<div>

### Backend
- Supabase 사용으로 부가적인 백엔드 구축 없이 백엔드 관련 로직 구현
- Drizzle ORM을 통해 전반적인 데이터베이스 쿼리, 디버깅 이슈를 피하고자 ORM 자체 RLS API 사용

</div>

</div>

## 프로젝트 구조

```text
onelog/
├── 📁 src/                    # 소스 코드
│   ├── 📁 app/               # Next.js App Router (라우팅)
│   ├── 📁 entities/          # 비즈니스 엔티티 (CRUD)
│   ├── 📁 features/          # 비즈니스 기능 (사용자 액션)
│   ├── 📁 widgets/           # 복합 UI 컴포넌트
│   ├── 📁 views/             # 페이지 뷰 컴포넌트
│   ├── 📁 shared/            # 공유 유틸리티
│   └── 📁 db/                # 데이터베이스 (스키마, 마이그레이션)
├── 📁 docs/                   # 프로젝트 문서
└── 📁 public/                 # 정적 파일
```

## 기술 스택

<div class="profile-grid">

### Framework

- Next.js (App Router)\
서버사이드 렌더링의 특징을 사용하여 SEO 최적화, 앱 라우터의 폴더 컨벤션으로 네비게이션에서 불필요한 오버헤드 제거
- TypeScript\
JS의 약타입 특성을 최소화, 생산성 저하를 막기 위해 필수적인 부분에 한해 타입핑
- React\
TanStack Query와 Next.js의 강력한 조합을 위해 서버 컴포넌트 적극 활용

</div>

---

<div class="profile-grid">

### Styling

- tailwindcss\
복잡한 스타일링과 파일 관리 및 클래스 작명에 고민을 덜고자 선택, 빠른 생산성과 중복 스타일링 관리 용이
- shadncn/ui\
모던하고 일관된 스타일과, 공통 UI 컴포넌트 작성에 불필요한 시간 낭비 최소화

</div>

---

<div class="profile-grid">

### State Management

- TanStack Query\
prefetchQuery, queryOption, InfiniteQuery, onMutate 등 강력한 유틸리티를 이용해 프론트 개발 편의성 증대
- zustand\
모달과 같은 전역 상태 관리와 persist API를 이용한 로컬 스토리지 관리

</div>

---

<div class="profile-grid">

### Form Validation

- React Hook Form\
사용자 폼 검증을 통해 안정적인 입출력 관리와 짧은 코드만으로 즉각적인 시각적 피드백
- Zod\
폼 검증과 데이터 검증을 최소화된 코드로 쉽게 정의

</div>

---

<div class="profile-grid">

### Backend

- Supabase\
Baas 서비스로 추가적인 서버 관리 없이 손쉽게 프로젝트 구축, 안전한 인증 관리와 Storage등의 부가 서비스 적극 사용
- Drizzle ORM\
프로젝트 바운더리 내에서 서버 코드 관리, Postgresql의 RLS 지원으로 손쉬운 정책 및 데이터 쿼리 작성

</div>
