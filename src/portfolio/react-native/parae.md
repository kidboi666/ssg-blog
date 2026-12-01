> 감정을 기록하고 다시 돌아보는 일기 앱

## 프로젝트 개요

<div class="profile-grid">

### Overview

- 감정과 일상을 기록하고, 달력과 검색으로 지난 일기를 돌아보는 앱입니다.
- 기획, 화면 설계, 앱, NestJS API까지 혼자 개발했습니다.

</div>

---

<div class="profile-grid">

### 기술 스택

- React Native, Expo, TypeScript, SQLite, Drizzle ORM, TanStack Query, Zustand
- NestJS, GitHub Actions, EAS

</div>

---

<div class="profile-grid">

### 출시

- 스토어 공개 이름은 **무드로그(MoodLog)**입니다.
- [App Store](https://apps.apple.com/kr/app/%EB%AC%B4%EB%93%9C%EB%A1%9C%EA%B7%B8/id6752590873) · [Google Play](https://play.google.com/store/apps/details?id=com.kidboi666.moodlog)

</div>

## 핵심 구현 내용

<div class="profile-grid">

### 로컬 우선 저장과 계정 분리

- 일기는 기기 SQLite에 먼저 저장해 오프라인에서도 바로 쓸 수 있습니다.
- 기록·통계·검색·조회 캐시를 계정별로 분리했습니다. 로그인 전 게스트 기록은 로그인만으로 계정에 귀속시키지 않고, 사용자가 가져오기를 선택하면 원본을 남긴 채 복사합니다.

</div>

---

<div class="profile-grid">

### 선택적 클라우드 동기화

- 동기화는 기본으로 꺼져 있고, 켜면 일기와 사진·음성을 업로드하고 다른 기기의 기록을 가져옵니다.
- 두 기기에서 같은 일기를 동시에 고치면 서버 수정본을 원래 기록에 적용하고 로컬 수정본은 새 일기로 보존해, 어느 쪽 내용도 잃지 않도록 했습니다.
- 다른 기기에서 지운 기록은 삭제 표시(tombstone)로 반영하고, 첨부 파일은 내려받을 때 크기와 SHA256으로 무결성을 확인합니다.

</div>

---

<div class="profile-grid">

### 서버 비동기 AI 회고

- 앱에서 AI 모델을 직접 호출하던 방식을 NestJS 서버의 비동기 작업으로 옮겨, 앱에서 API 키 의존을 없앴습니다.
- 일기 저장은 서버 작업 접수까지만 기다리고, 결과는 일기 상세에서 진행 상태와 함께 확인합니다.
- 일기 본문이 바뀌면 이전 결과에 수정 전 결과라는 표시를 해 내용과 회고가 어긋나지 않게 했습니다.

</div>

---

<div class="profile-grid">

### 데이터를 지키는 마이그레이션

- 일기 삭제, AI 제외 요청, 첨부 정리 예약을 하나의 SQLite 트랜잭션으로 묶었습니다.
- 앱 DB 마이그레이션은 되돌리는 대신 데이터를 보존하는 후속 마이그레이션으로 복구하도록 원칙을 정했습니다.

</div>

---

<div class="profile-grid">

### 배포 자동화

- GitHub Actions와 EAS로 미리보기·프로덕션 환경의 검사와 배포 흐름을 자동화했습니다.

</div>
