> 영수증을 등록하고 걸으면서 리워드를 받는 앱

## 프로젝트 개요

<div class="profile-grid">

### 역할

- 레포 생성과 Expo 초기 설정부터 출시·운영까지 앱 개발을 주도했습니다.
- 앱 구조, 네이티브 모듈, 배포 파이프라인을 단독으로 설계·구현했고, 랭킹·분석 일부는 팀원과 협업했습니다.

</div>

---

<div class="profile-grid">

### 기술 스택

- React Native 0.86, Expo SDK 57, Expo Router, TypeScript
- TanStack Query, Zustand, Reanimated 4
- Expo Modules API (Kotlin, Swift), CameraX, AVFoundation, CoreMotion
- EAS Build·Update, GitHub Actions, Sentry, Amplitude, Firebase Remote Config
- Jest, React Native Testing Library, Maestro, Storybook

</div>

---

<div class="profile-grid">

### 공개 앱

- [App Store](https://apps.apple.com/kr/app/id6759081542) · [Google Play](https://play.google.com/store/apps/details?id=com.prismx.returnx)

</div>

## 핵심 구현 내용

<div class="profile-grid">

### 백그라운드 만보기 네이티브 모듈

- Android는 걸음 센서와 Foreground Service로 앱이 종료된 상태에서도 걸음을 수집하고, 기기 재부팅 후 수집을 자동 재개합니다.
- 재부팅으로 센서 누적값이 초기화되는 경우를 부팅 식별자로 판별해 기준점을 다시 잡습니다.
- iOS는 CoreMotion으로 같은 계약을 구현했습니다.
- 자정 직후 첫 걸음까지의 공백 때문에 걸음이 누락되던 문제를, 확실한 오늘 몫만 오늘로 계산하고 날짜별 최종값을 보관하도록 수정했습니다.
- 걸음 계산·상태 저장·권한 정책에 Kotlin 단위 테스트를 작성하고, 날짜 전환 회귀 테스트를 추가했습니다.

</div>

---

<div class="profile-grid">

### 영수증 카메라 네이티브 모듈

- CameraX(Android)와 AVFoundation(iOS)으로 영수증 촬영용 네이티브 카메라 뷰를 구현했습니다.
- 모듈 계약을 상태 이벤트와 회전을 반영한 촬영으로 재설계하고, Android 카메라 초기화·프리뷰 재연결 문제를 해결했습니다.
- 카메라 실패 시 앨범 선택으로 대체하고, 업로드 전에 이미지 용량을 줄였습니다.
- 클라이언트 OCR을 제거하고 서버 판정으로 전환했습니다.
- 촬영부터 제출까지의 흐름을 Maestro E2E 테스트로 검증합니다.

</div>

---

<div class="profile-grid">

### 삼성 헬스 · 광고 SDK 연동

- Samsung Health Data SDK로 권한을 요청하고 걸음 수를 동기화했습니다. 권한 거부와 사용자가 해결할 수 있는 오류를 구분해 처리합니다.
- iOS에서 Meta Audience Network를 연동하고, SDK 업데이트 중 발생한 Android 컴파일 충돌을 해결했습니다.

</div>

---

<div class="profile-grid">

### 앱 진입 안정성

- 권한 요청이나 상태 조회가 응답하지 않을 때 타임아웃을 적용해 홈 진입이 멈추지 않도록 했습니다.
- 딥링크 SDK 대기로 스플래시에 갇히는 문제를 수정했습니다.
- EAS Update와 Remote Config의 재시도·타임아웃 정책을 조정해 콜드 스타트 대기 시간을 줄였습니다.

</div>

---

<div class="profile-grid">

### 오류 관측 (Sentry)

- 화면별 복구 동작과 Sentry 오류 보고를 공통 에러 경계로 통합했습니다.
- OTA 번들에서도 소스맵과 업데이트 정보를 보존해 버전별로 오류 원인을 추적할 수 있게 했습니다.
- 개인정보 정제 규칙을 두고 세션 리플레이 수집 범위를 줄였습니다.

</div>

---

<div class="profile-grid">

### 빌드 · 배포 자동화

- PR마다 GitHub Actions에서 타입 검사·테스트·아키텍처 규칙을 검증하고, EAS로 빌드와 스토어 제출을 자동화했습니다.
- OTA 경로를 유지보수용(production)과 출시 준비용(preview)으로 나누고, 배포 시 Sentry 소스맵을 자동 업로드합니다.
- Android 릴리스에 R8 최적화와 리소스 축소를 적용하고, 이 과정의 카카오 SDK·Sentry 매핑 문제를 해결했습니다.

</div>

---

<div class="profile-grid">

### 아키텍처와 테스트

- FSD 기반 7개 레이어 구조를 설계·문서화하고, TypeScript 컴파일러 API로 레이어 의존 방향을 검사하는 스크립트를 CI에 넣었습니다.
- Jest와 React Native Testing Library로 테스트 케이스 약 3,350개를 작성했습니다.
- Expo SDK 55→57(React Native 0.86) 업그레이드와 Reanimated 4 전환, React Compiler 적용을 진행했습니다.

</div>

---

<div class="profile-grid">

### AI 에이전트 협업

- 에이전트 작업 규칙을 문서로 정의하고 Codex·Claude Code에 이슈 단위로 작업을 맡겼습니다.
- 에이전트가 만든 코드는 아키텍처 검사·테스트·PR 정책 CI를 통과해야만 병합되도록 했습니다.

</div>

---

<div class="profile-grid">

### 그 밖의 구현 기능

- 매장 지도(Naver Map): 마커 메모리 누수·Android 크래시 수정, 비활성 탭 지도 렌더링 중단
- 몰 결제(PortOne), 카카오·Apple 로그인, 푸시 알림, 초대·공유
- 미션·출석·퀴즈 리워드, 오퍼월·AdMob, Remote Config 기반 점검·강제 업데이트, Amplitude 분석·실험

</div>
