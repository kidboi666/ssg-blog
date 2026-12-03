import type { ImageMetadata } from "astro";
import paraeCover from "../../public/images/portfolio/parae_cover.png";
import returnxCover from "../../public/images/portfolio/returnx_cover.png";

type Project = {
  slug: string;
  href: string;
  title: string;
  kind: "Company" | "Personal";
  platform: "React Native" | "Web";
  period: string;
  summary: string;
  highlights: string[];
  cover?: ImageMetadata;
};

export const FEATURED_PROJECTS = [
  {
    slug: "returnx",
    href: "/portfolio/react-native/returnx",
    title: "리턴엑스 앱",
    kind: "Company",
    platform: "React Native",
    period: "2025.12 - 2026.11",
    summary: "영수증 리워드 · 만보기 앱을 0→1로 개발하고 출시·운영했습니다.",
    highlights: [
      "Kotlin·Swift 네이티브 모듈 4종",
      "EAS·GitHub Actions 배포 자동화",
      "Sentry 오류 관측 체계",
    ],
    cover: returnxCover,
  },
  {
    slug: "parae",
    href: "/portfolio/react-native/parae",
    title: "Parae (무드로그)",
    kind: "Personal",
    platform: "React Native",
    period: "2025.02 - 2026.11",
    summary: "감정 기록 앱을 1인으로 기획·개발해 두 스토어에 출시했습니다.",
    highlights: [
      "로컬 우선 저장과 계정별 클라우드 동기화",
      "NestJS 서버 비동기 AI 회고",
      "App Store · Google Play 출시",
    ],
    cover: paraeCover,
  },
] as const satisfies readonly Project[];

export const OTHER_PROJECTS = [
  {
    slug: "xcrew",
    href: "/portfolio/web/xcrew",
    title: "엑스크루 웹",
    kind: "Company",
    platform: "Web",
    period: "2026.10 - 2026.11",
    summary:
      "Next.js 기반을 구성하고 캠페인 결과·증빙 제출 흐름을 만들었습니다.",
    highlights: [],
  },
  {
    slug: "onelog",
    href: "/portfolio/web/onelog",
    title: "OneLog (하루한줄)",
    kind: "Personal",
    platform: "Web",
    period: "2024.09 - 2024.12",
    summary: "Next.js App Router와 Supabase로 만든 감정 기록 웹 서비스입니다.",
    highlights: [],
  },
] as const satisfies readonly Project[];

export const ALL_PROJECTS = [...FEATURED_PROJECTS, ...OTHER_PROJECTS];
