import image_7e35105ebe9136af92a8d3ef59e755fe77f24e1a from 'figma:asset/7e35105ebe9136af92a8d3ef59e755fe77f24e1a.png';
import image_24937d1a5da0672daf3423d50c3f52112c8eadde from 'figma:asset/24937d1a5da0672daf3423d50c3f52112c8eadde.png';
import { useState, useEffect } from "react";
import { ChevronLeft, Search } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import LogoVmsRow from "../imports/LogoVmsRow-3-1480";
import heroImage from "figma:asset/707c7bea6389e3748c057a87d2f94ea91d6719a3.png";
import newThumbnail1 from "figma:asset/8501fd35cdd82687f778692528dfea7160589162.png";
import newThumbnail2 from "figma:asset/b7139e5d0c520004354d987a3e1d6f3cb23bd313.png";
import { ImageManagementPanel } from './ImageManagementPanel';

interface OfferingPageProps {
  onBack: () => void;
  onCardClick: (data: CardData) => void;
  initialPlatform?: PlatformFilter;
}

// 필터 상태 타입
type FilterType = "platform" | "function" | "category";
export type PlatformFilter = "Oceanlife" | "WISER" | "SIM";
type FunctionFilter =
  | "Digital_ID"
  | "Healthcare"
  | "Shopping"
  | "Career"
  | "Benefits"
  | "Community"
  | "Analytics"
  | "Automation"
  | "Monitoring"
  | "Consulting";

type CategoryFilter = string;

interface FilterState {
  platform: PlatformFilter | null;
  function: FunctionFilter | null;
  category: CategoryFilter | null;
}

// Oceanlife 기능별 카드 데이터 (8개)
const OCEANLIFE_CARDS = [
  {
    id: 101,
    title: "디지털 ID 발급 및 관리",
    description:
      "블록체인 기반 선원 신원 통합 관리 서비스입니다. 선원번호로 등록하면 디지털 ID 카드가 생성되어 모든 해상 서비스를 하나의 계정으로 이용할 수 있습니다.",
    category: "Digital Identity",
    featured: true,
    platform: "Oceanlife" as PlatformFilter,
    functions: ["Digital_ID"] as FunctionFilter[],
    imageUrl:
      image_7e35105ebe9136af92a8d3ef59e755fe77f24e1a,
  },
  {
    id: 102,
    title: "개인건강기록(PHR) 등록",
    description:
      "선상에서 개인의 건강 데이터를 체계적으로 관리하고 등록할 수 있는 서비스입니다. 건강 데이터 입력 시 포인트를 적립할 수 있습니다.",
    category: "Health Management",
    featured: false,
    platform: "Oceanlife" as PlatformFilter,
    functions: ["Healthcare"] as FunctionFilter[],
    imageUrl: newThumbnail1,
  },
  {
    id: 103,
    title: "원격 영상진료 예약/참여",
    description:
      "바다 위에서도 전문의와 실시간 영상 진료를 받을 수 있는 서비스입니다. 24시간 예약 가능하며 응급상황 시 우선 진료를 제공합니다.",
    category: "Telemedicine",
    featured: false,
    platform: "Oceanlife" as PlatformFilter,
    functions: ["Healthcare"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWxlbWVkaWNpbmUlMjBvbmxpbmUlMjBkb2N0b3J8ZW58MXx8fHwxNzU2Mjc4ODA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 104,
    title: "AI 증상 상담",
    description:
      "AI 기반 증상 분석을 통해 즉시 건강 상담을 받을 수 있는 서비스입니다. 24시간 언제든지 증상을 입력하면 AI가 예비 진단과 대처방안을 제공합니다.",
    category: "AI Healthcare",
    featured: false,
    platform: "Oceanlife" as PlatformFilter,
    functions: ["Healthcare"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1551601651-2a8555f1a136?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaSUyMG1lZGljYWwlMjBhc3Npc3RhbnR8ZW58MXx8fHwxNzU2Mjc4ODEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 105,
    title: "응급 SOS 상담",
    description:
      "응급 상황 시 즉시 의료진과 연결되는 긴급 상담 서비스입니다. GPS 위치정보와 함께 응급구조 요청이 가능합니다.",
    category: "Emergency Care",
    featured: false,
    platform: "Oceanlife" as PlatformFilter,
    functions: ["Healthcare"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWVyZ2VuY3klMjBtZWRpY2FsJTIwc29zfGVufDF8fHx8MTc1NjI3ODgxM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 106,
    title: "의약품 관리 및 재고 확인",
    description:
      "선상 의약품 재고를 실시간으로 관리하고 유통기한을 추적할 수 있는 서비스입니다. 부족한 의약품은 자동으로 보충 주문됩니다.",
    category: "Medicine Management",
    featured: false,
    platform: "Oceanlife" as PlatformFilter,
    functions: ["Healthcare"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2luZSUyMG1hbmFnZW1lbnQlMjBwaGFybWFjeXxlbnwxfHx8fDE3NTYyNzg4MTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 107,
    title: "Vessel 쇼핑 (생활필수품 구매)",
    description:
      "선원들을 위한 전용 쇼핑 플랫폼입니다. 선상 생활에 필요한 용품부터 개인 물품까지 다양한 상품을 포인트나 결제로 주문할 수 있습니다.",
    category: "E-commerce",
    featured: false,
    platform: "Oceanlife" as PlatformFilter,
    functions: ["Shopping"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBzaG9wcGluZyUyMG1vYmlsZSUyMGFwcHxlbnwxfHx8fDE3NTYyNzg4MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 108,
    title: "Oceanlife 포인트 적립/사용",
    description:
      "건강기록 등록, 의약품 관리 등의 활동으로 포인트를 적립하고, 의료 진료나 쇼핑에 사용할 수 있는 통합 포인트 관리 시스템입니다.",
    category: "Point System",
    featured: false,
    platform: "Oceanlife" as PlatformFilter,
    functions: ["Digital_ID"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXdhcmQlMjBwb2ludCUyMHN5c3RlbSUyMGFwcHxlbnwxfHx8fDE3NTYyNzg4MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

// WISER 기능별 카드 데이터 (7개)
const WISER_CARDS = [
  {
    id: 201,
    title: "은퇴 선원 재취업 매칭",
    description:
      "은퇴한 선원들의 육상 재취업을 위한 맞춤형 교육과 일자리 매칭 서비스입니다. 개인별 경력 분석을 통해 최적의 직종을 추천합니다.",
    category: "Career Transition",
    featured: true,
    platform: "WISER" as PlatformFilter,
    functions: ["Career"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1566995956590-7731f4b389ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmYXJlciUyMGNyZXclMjB0cmFpbmluZ3xlbnwxfHx8fDE3NTYyNzg4MDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 202,
    title: "직업 재교육 & 훈련 프로그램",
    description:
      "은퇴 선원들의 육상 직업 적응을 위한 온라인 훈련 프로그램과 자격증 취득 지원 시스템입니다.",
    category: "Training & Education",
    featured: false,
    platform: "WISER" as PlatformFilter,
    functions: ["Career"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFpbmluZyUyMGVkdWNhdGlvbiUyMGNlcnRpZmljYXRpb258ZW58MXx8fHwxNzU2Mjc4ODA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 203,
    title: "커리어 컨설팅",
    description:
      "개인별 경력과 적성을 분석하여 최적의 진로를 제시하는 전문 커리어 컨설팅 서비스입니다.",
    category: "Career Consulting",
    featured: false,
    platform: "WISER" as PlatformFilter,
    functions: ["Career"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJlZXIlMjBjb25zdWx0aW5nJTIwbWVudG9yaW5nfGVufDF8fHx8MTc1NjI3ODgxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 204,
    title: "구독형 파트너 할인 서비스",
    description:
      "하나의 구독으로 식품, 연료, 웰빙, 소매 분야의 검증된 파트너사 할인 혜택을 제공하는 통합 서비스입니다.",
    category: "Subscription Benefits",
    featured: false,
    platform: "WISER" as PlatformFilter,
    functions: ["Benefits"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9wcGluZyUyMGRpc2NvdW50JTIwY2FyZHxlbnwxfHx8fDE3NTYyNzg4MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 205,
    title: "필수 생활 서비스 (식품/연료/웰빙/소매)",
    description:
      "선원과 가족들의 생활에 필요한 필수 서비스들을 하나의 플랫폼에서 제공하는 통합 생활 서비스입니다.",
    category: "Life Services",
    featured: false,
    platform: "WISER" as PlatformFilter,
    functions: ["Benefits"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1556909114-c5486b8e7b2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaWZlc3R5bGUlMjBzZXJ2aWNlcyUyMGVzc2VudGlhbHN8ZW58MXx8fHwxNzU2Mjc4ODE2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 206,
    title: "노동 존엄성 & 지속가능 고용 모델",
    description:
      "선원들의 노동 존엄성을 보장하고 지속가능한 고용 기회를 창출하는 사회적 가치 프로그램입니다.",
    category: "Social Impact",
    featured: false,
    platform: "WISER" as PlatformFilter,
    functions: ["Career"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBpbXBhY3QlMjBlbXBsb3ltZW50fGVufDF8fHx8MTc1NjI3ODgxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 207,
    title: "커뮤니티 네트워크 참여",
    description:
      "선원 가족들을 위한 커뮤니티, 상담 서비스, 교육 지원 등을 제공하는 종합 가족 지원 플랫폼입니다.",
    category: "Community",
    featured: false,
    platform: "WISER" as PlatformFilter,
    functions: ["Community"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1511895426328-dc8714191300?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBzdXBwb3J0JTIwY29tbXVuaXR5fGVufDF8fHx8MTc1NjI3ODgwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

// SIM 기능별 카드 데이터 (8개)
const SIM_CARDS = [
  {
    id: 301,
    title: "선박 도면 디지털화",
    description:
      "기존 종이 도면을 디지털화하여 3D 모델링과 실시간 수정이 가능한 통합 도면 관리 시스템입니다.",
    category: "Digital Transformation",
    featured: true,
    platform: "SIM" as PlatformFilter,
    functions: ["Analytics"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwJTIwZGVzaWduJTIwZGlnaXRhbHxlbnwxfHx8fDE3NTYyNzg4MTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 302,
    title: "해양 플랫폼 관리 자동화",
    description:
      "인천항과 평택당진항에 도입된 AGV 기반 자동화 컨테이너 터미널 운영 시스템으로 처리량을 25% 증대시켰습니다.",
    category: "Automation",
    featured: false,
    platform: "SIM" as PlatformFilter,
    functions: ["Automation"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1700760588514-c16b131583db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMHBvcnQlMjBvcGVyYXRpb25zfGVufDF8fHx8MTc1NjI3ODc5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 303,
    title: "설비 모니터링 시스템",
    description:
      "서남해 해상풍력단지 400MW 규모의 실시간 발전량 모니터링 및 기상 예측 시스템으로 발전 효율을 15% 향상시켰습니다.",
    category: "Monitoring",
    featured: false,
    platform: "SIM" as PlatformFilter,
    functions: ["Monitoring"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1705590002103-ca91a4fb5ca0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZzaG9yZSUyMG9pbCUyMHBsYXRmb3JtfGVufDF8fHx8MTc1NjI3ODE5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 304,
    title: "수직 AI 기반 예측 분석",
    description:
      "해양 운영의 복잡성에서 통찰력을 도출하는 AI 기반 데이터 분석 시스템입니다. 도메인 전문 지식과 수직 AI를 융합했습니다.",
    category: "AI Analytics",
    featured: false,
    platform: "SIM" as PlatformFilter,
    functions: ["Analytics"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc1NjI3ODgwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 305,
    title: "운영 데이터 시각화",
    description:
      "복잡한 해양 운영 데이터를 직관적인 대시보드와 차트로 시각화하여 실시간 의사결정을 지원합니다.",
    category: "Data Visualization",
    featured: false,
    platform: "SIM" as PlatformFilter,
    functions: ["Analytics"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTYyNzg4MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 306,
    title: "리스크 관리 시뮬레이션",
    description:
      "현대해상과 삼성화재가 사용하는 선박 보험료 산정 및 사고 예방 AI 분석 시스템으로 클레임 처리를 50% 단축했습니다.",
    category: "Risk Management",
    featured: false,
    platform: "SIM" as PlatformFilter,
    functions: ["Analytics"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1631039640848-d1ff33aaf5b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJpdGltZSUyMGluc3VyYW5jZSUyMGRvY3VtZW50YXRpb258ZW58MXx8fHwxNzU2Mjc4ODAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 307,
    title: "특허 기반 해양 운영 모듈",
    description:
      "현장 검증을 거친 해양 특허 포트폴리오를 기반으로 선박, 해양 플랫폼에서 네이티브로 작동하는 통합 관제 시스템��니다.",
    category: "Patent Technology",
    featured: false,
    platform: "SIM" as PlatformFilter,
    functions: ["Automation"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaGlwJTIwY29udHJvbCUyMG5hdmlnYXRpb258ZW58MXx8fHwxNzU2Mjc4ODA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 308,
    title: "DX 컨설팅 & 시스템 통합",
    description:
      "해양 산업의 디지털 전환을 위한 전문 컨설팅 서비스와 시스템 통합 솔루션을 제공합니다.",
    category: "Digital Consulting",
    featured: false,
    platform: "SIM" as PlatformFilter,
    functions: ["Consulting"] as FunctionFilter[],
    imageUrl:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdWx0aW5nJTIwc3lzdGVtJTIwaW50ZWdyYXRpb258ZW58MXx8fHwxNzU2Mjc4ODIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

// 통합 카드 데이터
export const CARD_DATA = [
  ...OCEANLIFE_CARDS,
  ...WISER_CARDS,
  ...SIM_CARDS,
];

// 카드의 첫 번째 이미지를 결정하는 공통 함수 (이미지 관리 시스템과 연동)
export const getCardFirstImage = (cardData: CardData): string => {
  // 이미지 관리 시스템에서 썸네일을 가져오려고 시도
  // 하지만 여기서는 useImageManager 훅을 사용할 수 없으므로
  // 로컬 스토리지에서 직접 읽어옴
  try {
    const stored = localStorage.getItem('vms-card-images');
    if (stored) {
      const imageStore = JSON.parse(stored);
      const cardImages = imageStore[cardData.id];
      if (cardImages && cardImages.images && cardImages.images.length > 0) {
        return cardImages.images[0];
      }
    }
  } catch (error) {
    console.warn('Failed to load stored images:', error);
  }

  // 기본 이미지 로직 (기존과 동일)
  const isPHRCard = cardData.id === 102;
  
  if (isPHRCard) {
    return newThumbnail2;
  } else {
    return cardData.imageUrl || newThumbnail1;
  }
};

// 플랫폼별 카드 데이터에서 카테고리 동적 생성
const generateCategoriesFromCards = (platform?: PlatformFilter | null) => {
  // 선택된 플랫폼에 따라 카드 필터링
  const filteredCards = platform 
    ? CARD_DATA.filter(card => card.platform === platform)
    : CARD_DATA;
  
  // 필터링된 카드에서 고유한 카테고리 추출
  const uniqueCategories = [...new Set(filteredCards.map(card => card.category))];
  
  // 카테고리를 정렬하고 라벨-값 객체로 변환
  const categoryItems = uniqueCategories
    .sort()
    .map(category => ({
      label: category,
      value: category.toLowerCase().replace(/[^a-z0-9]/g, '_'), // 안전한 값으로 변환
      featured: false
    }));

  // 실제 카드 카테고리만 반환
  return categoryItems;
};

// 기능별 매핑
const FUNCTION_MAPPING = {
  Digital_ID: "Digital ID",
  Healthcare: "Healthcare",
  Shopping: "Shopping",
  Career: "Career",
  Benefits: "Benefits",
  Community: "Community",
  Analytics: "Analytics",
  Automation: "Automation",
  Monitoring: "Monitoring",
  Consulting: "Consulting",
};

function HeroSection({ onBack }: { onBack: () => void }) {
  return (
    <div
      className="bg-center bg-cover bg-no-repeat h-[200px] md:h-[220px] lg:h-[240px] relative shrink-0 w-full"
      style={{
        backgroundImage: `url('${heroImage}')`,
        backgroundPosition: "center center",
        backgroundSize: "cover",
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30"></div>
      {/* Header with consistent styling */}
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 md:h-18 lg:h-20">
              {/* Logo */}
              <div className="flex items-center">
                <div className="h-8 md:h-10 w-auto">
                  <LogoVmsRow />
                </div>
              </div>

              {/* Back button */}

            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

function IndustryFilter({ 
  selectedCategory, 
  onCategoryChange,
  selectedPlatform
}: { 
  selectedCategory: CategoryFilter | null; 
  onCategoryChange: (category: CategoryFilter | null) => void; 
  selectedPlatform: PlatformFilter | null;
}) {
  // 선택된 플랫폼에 따라 카테고리 동적 생성
  const platformCategories = generateCategoriesFromCards(selectedPlatform);
  
  return (
    <div className="relative shrink-0 w-full bg-white">
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2 items-center justify-start px-4 md:px-8 lg:px-[140px] py-8 md:py-12 lg:py-[60px] relative w-full">
          {/* Platform 정보 표시 */}
          {selectedPlatform && (
            <div className="w-full text-center mb-4">
              <div className="font-['Inter:Medium',_sans-serif] font-medium text-[#555555] text-[12px] tracking-[-0.3px] uppercase mb-2">
                <p className="leading-[1.4]">{selectedPlatform} Platform Categories</p>
              </div>
            </div>
          )}
          
          <div className="content-start flex flex-wrap gap-2 items-start justify-center relative shrink-0 w-full">
            {platformCategories.length > 0 ? (
              platformCategories.map((category, index) => {
                const isSelected = selectedCategory === category.label;
                
                return (
                  <div
                    key={category.value}
                    onClick={() => {
                      const newValue = isSelected ? null : category.label;
                      onCategoryChange(newValue);
                    }}
                    className={`
                    group
                    ${isSelected ? "bg-[#152a8c] border-[#152a8c] hover:bg-[#1e3598] hover:border-[#1e3598] hover:shadow-lg" : "bg-white border-[#d6d6d6] hover:bg-[#f8f9ff] hover:border-[#152a8c] hover:shadow-md"} 
                    box-border content-stretch flex gap-2.5 items-center justify-center 
                    px-3.5 py-[5px] relative rounded-[50px] shrink-0 cursor-pointer 
                    transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-0.5 active:scale-95
                  `}
                  >
                    <div className="absolute border border-solid inset-0 pointer-events-none rounded-[50px]" />
                    <div
                      className={`
                      font-['Inter:Medium',_sans-serif] 
                      font-medium leading-[0] not-italic relative shrink-0 
                      ${isSelected ? "text-white" : "text-[#111111] group-hover:text-[#152a8c]"} 
                      text-[14px] text-nowrap tracking-[-0.35px] transition-colors duration-300
                    `}
                    >
                      <p className="leading-[1.4] whitespace-pre">
                        {category.label}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-4">
                <div className="font-['Inter:Medium',_sans-serif] font-medium text-[#555555] text-[14px] tracking-[-0.35px]">
                  <p className="leading-[1.4]">
                    {selectedPlatform ? `${selectedPlatform} 플랫폼에 사용 가능한 카테고리가 없습니다.` : '플랫폼을 선택해주세요.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SideMenu({
  filters,
  onFilterChange,
  selectedCategory,
}: {
  filters: FilterState;
  onFilterChange: (
    type: FilterType,
    value: string | null,
  ) => void;
  selectedCategory: CategoryFilter | null;
}) {
  const RadioButton = ({
    checked,
    disabled = false,
  }: {
    checked: boolean;
    disabled?: boolean;
  }) => (
    <div className="relative shrink-0 size-5">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <circle
          cx="10"
          cy="10"
          fill="white"
          r="7"
          stroke={disabled ? "#B3B3B3" : "#111111"}
        />
        {checked && (
          <circle cx="10" cy="10" fill="#111111" r="5.5" />
        )}
      </svg>
    </div>
  );

  // 현재 선택된 플랫폼에 따라 표시할 기능 필터 결정
  const getAvailableFunctions = () => {
    if (!filters.platform) return [];

    switch (filters.platform) {
      case "Oceanlife":
        return [
          "Digital_ID",
          "Healthcare",
          "Shopping",
        ] as FunctionFilter[];
      case "WISER":
        return [
          "Career",
          "Benefits",
          "Community",
        ] as FunctionFilter[];
      case "SIM":
        return [
          "Analytics",
          "Automation",
          "Monitoring",
          "Consulting",
        ] as FunctionFilter[];
      default:
        return [];
    }
  };

  const availableFunctions = getAvailableFunctions();

  return (
    <div className="hidden lg:flex content-stretch flex-col gap-10 items-start justify-center relative shrink-0 w-[323px]">
      {/* Active Category Filter Display */}
      {selectedCategory && (
        <div className="content-stretch flex flex-col gap-3 items-start justify-start relative shrink-0 w-full p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#152a8c] text-[12px] tracking-[-0.3px] uppercase w-full">
            <p className="leading-[1.4]">Active Filter</p>
          </div>
          <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#111111] text-[14px] tracking-[-0.35px] w-full">
            <p className="leading-[1.4]">
              {selectedCategory}
            </p>
          </div>
        </div>
      )}

      {/* Platform Filter */}
      <div className="content-stretch flex flex-col gap-5 items-start justify-start relative shrink-0 w-full">
        <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#111111] text-[14px] tracking-[-0.35px] uppercase w-full">
          <p className="leading-[1.4]">Platform</p>
        </div>
        <div className="content-stretch flex flex-col gap-2 items-start justify-start relative shrink-0 w-full">
          {(
            ["Oceanlife", "WISER", "SIM"] as PlatformFilter[]
          ).map((platform) => (
            <div
              key={platform}
              className="content-stretch flex gap-1 items-center justify-start relative shrink-0 w-full cursor-pointer"
              onClick={() =>
                onFilterChange("platform", platform)
              }
            >
              <RadioButton
                checked={filters.platform === platform}
              />
              <div className="font-['Inter:Regular',_sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#111111] text-[14px] text-nowrap tracking-[-0.35px]">
                <p className="leading-[1.4] whitespace-pre">
                  {platform}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Functions Filter */}
      {availableFunctions.length > 0 && (
        <div className="content-stretch flex flex-col gap-5 items-start justify-start relative shrink-0 w-full">
          <div className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[0] not-italic relative shrink-0 text-[#111111] text-[14px] tracking-[-0.35px] uppercase w-full">
            <p className="leading-[1.4]">Functions</p>
          </div>
          <div className="content-stretch flex flex-col gap-2 items-start justify-start relative shrink-0 w-full">
            {availableFunctions.map((func) => (
              <div
                key={func}
                className="content-stretch flex gap-1 items-center justify-start relative shrink-0 w-full cursor-pointer"
                onClick={() => onFilterChange("function", func)}
              >
                <RadioButton
                  checked={filters.function === func}
                />
                <div className="font-['Inter:Regular',_sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#111111] text-[14px] text-nowrap tracking-[-0.35px]">
                  <p className="leading-[1.4] whitespace-pre">
                    {FUNCTION_MAPPING[func]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export interface CardData {
  id: number;
  title: string;
  description: string;
  category: string;
  featured: boolean;
  platform: PlatformFilter;
  functions: FunctionFilter[];
  imageUrl?: string;
}

function Card({
  data,
  onCardClick,
  refreshKey,
}: {
  data: CardData;
  onCardClick: (data: CardData) => void;
  refreshKey?: number;
}) {
  return (
    <div
      className="min-h-[237px] w-full sm:w-[300px] md:w-[322px] relative rounded-[8px] shrink-0 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => onCardClick(data)}
    >
      <div className="content-stretch flex flex-col items-start justify-start min-h-inherit overflow-clip relative w-full">
        {/* Image */}
        <div className="aspect-[260/130] relative shrink-0 w-full overflow-hidden rounded-t-[8px]">
          <ImageWithFallback
            key={`${data.id}-${refreshKey}`} // refreshKey를 사용하여 강제 리렌더링
            src={getCardFirstImage(data)}
            alt={data.title}
            className="absolute inset-0 w-full h-full object-cover rounded-t-[8px] transition-transform duration-300 ease-in-out hover:scale-110"
          />
          {data.featured && (
            <div className="absolute right-2 size-4 top-2 z-10">
              <div className="absolute inset-[-4.167%]">
                <svg
                  className="block size-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 18 18"
                >
                  <path
                    d="M9 2L11.09 6.26L16 7L12 10.74L13.18 15.74L9 13.5L4.82 15.74L6 10.74L2 7L6.91 6.26L9 2Z"
                    fill="#111111"
                    stroke="white"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="bg-white relative shrink-0 w-full">
          <div className="relative size-full">
            <div className="box-border content-stretch flex flex-col gap-5 items-start justify-start p-[20px] relative w-full">
              {/* Title and Description */}
              <div className="content-stretch flex flex-col gap-[3px] items-start justify-start leading-[0] not-italic relative shrink-0 w-full">
                <div className="font-['Inter:Medium',_sans-serif] font-medium relative shrink-0 text-[#111111] text-[16px] tracking-[-0.4px] w-full">
                  <p className="leading-[1.4]">{data.title}</p>
                </div>
                <div className="font-['Inter:Regular',_sans-serif] font-normal min-h-[3.5rem] relative shrink-0 text-[#555555] text-[12px] tracking-[-0.3px] w-full">
                  <p className="leading-[1.4] line-clamp-3">
                    {data.description}
                  </p>
                </div>
              </div>

              {/* Category Badge */}
              <div className="bg-[#f7f7f7] box-border content-stretch flex gap-2.5 items-center justify-center px-2 py-1 relative rounded-[50px] shrink-0">
                <div className="font-['Inter:Regular',_sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#555555] text-[10px] text-nowrap uppercase">
                  <p className="leading-[1.2] whitespace-pre">
                    {data.category}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function ContentGrid({
  onCardClick,
  initialPlatform,
  selectedCategory,
  onPlatformChange,
}: {
  onCardClick: (data: CardData) => void;
  initialPlatform?: PlatformFilter;
  selectedCategory?: CategoryFilter | null;
  onPlatformChange: (platform: PlatformFilter) => void;
}) {
  const [filters, setFilters] = useState<FilterState>({
    platform: initialPlatform || "Oceanlife",
    function: null,
    category: selectedCategory || null,
  });
  const [platformChanged, setPlatformChanged] = useState<PlatformFilter | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  // 이미지 변경사항을 감지하기 위한 스토리지 이벤트 리스너
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'vms-card-images') {
        setRefreshKey(prev => prev + 1);
      }
    };

    // 같은 탭에서의 변경사항을 감지하기 위한 커스텀 이벤트
    const handleImageUpdate = () => {
      setRefreshKey(prev => prev + 1);
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('vms-images-updated', handleImageUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('vms-images-updated', handleImageUpdate);
    };
  }, []);

  // selectedCategory가 변경될 때 filters 업데이트
  useEffect(() => {
    setFilters(prev => ({
      ...prev,
      category: selectedCategory || null,
    }));
  }, [selectedCategory]);

  // 플랫폼 변경을 상위 컴포넌트에 알림 (렌더링 후)
  useEffect(() => {
    if (platformChanged) {
      onPlatformChange(platformChanged);
      setPlatformChanged(null);
    }
  }, [platformChanged, onPlatformChange]);

  const handleFilterChange = (
    type: FilterType,
    value: string | null,
  ) => {
    setFilters((prev) => {
      // 플랫폼이 변경되면 function 필터 초기화
      if (type === "platform") {
        // 플랫폼 변경을 나중에 처리하도록 마킹
        setPlatformChanged(value as PlatformFilter);
        return {
          ...prev,
          platform: value as PlatformFilter,
          function: null,
        };
      }
      return {
        ...prev,
        [type]: value,
      };
    });
  };

  // 필터에 따라 카드 데이터 필터링
  const filteredCards = CARD_DATA.filter((card) => {
    // 카테고리 필터
    if (filters.category) {
      // 선택된 카테고리와 정확히 일치하는 카드만 표시
      if (card.category !== filters.category) {
        return false;
      }
    }

    // 플랫폼 필터
    if (
      filters.platform &&
      card.platform !== filters.platform
    ) {
      return false;
    }

    // 기능 필터
    if (
      filters.function &&
      !card.functions.includes(filters.function)
    ) {
      return false;
    }

    return true;
  });

  return (
    <div className="relative shrink-0 w-full bg-white">
      <div className="relative size-full">
        <div className="box-border content-stretch flex gap-4 md:gap-6 lg:gap-[30px] items-start justify-start pb-8 md:pb-12 lg:pb-[60px] pt-0 px-4 md:px-6 lg:px-[30px] relative w-full">
          <SideMenu
            filters={filters}
            onFilterChange={handleFilterChange}
            selectedCategory={selectedCategory}
          />
          <div className="basis-0 content-start flex flex-col gap-6 grow items-start justify-start min-h-px min-w-px relative shrink-0">
            {/* Results Count */}
            <div className="w-full">
              <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic text-[#555555] text-[14px] tracking-[-0.35px]">
                <p className="leading-[1.4]">
                  {filteredCards.length}개의 솔루션
                  {filters.category && (
                    <span className="text-[#111111]">
                      {" "}in {filters.category}
                    </span>
                  )}
                  {filters.platform && (
                    <span className="text-[#111111]"> on {filters.platform}</span>
                  )}
                  {filters.function && (
                    <span className="text-[#111111]"> for {FUNCTION_MAPPING[filters.function]}</span>
                  )}
                </p>
              </div>
            </div>

            {/* Cards Grid or Empty State */}
            {filteredCards.length > 0 ? (
              <div className="content-start flex flex-wrap gap-4 md:gap-6 lg:gap-[30px] items-start justify-start w-full">
                {filteredCards.map((card) => (
                  <Card
                    key={card.id}
                    data={card}
                    onCardClick={onCardClick}
                    refreshKey={refreshKey}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 px-8 w-full">
                <div className="text-center max-w-md">
                  <div className="font-['Inter:Medium',_sans-serif] font-medium text-[#111111] text-[18px] tracking-[-0.45px] mb-2">
                    <p className="leading-[1.4]">검색 결과가 없습니다</p>
                  </div>
                  <div className="font-['Inter:Regular',_sans-serif] font-normal text-[#555555] text-[14px] tracking-[-0.35px]">
                    <p className="leading-[1.4]">
                      선택한 필터 조건에 맞는 솔루션을 찾을 수 없습니다. 다른 필터를 시도해보세요.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="relative shrink-0 w-full bg-white border-t border-[#f0f0f0]">
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-start px-4 md:px-6 lg:px-[30px] py-6 md:py-8 lg:py-10 relative w-full">
          <div className="font-['Inter:Regular',_sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#111111] text-[14px] text-nowrap tracking-[-0.35px]">
            <p className="leading-[1.4] whitespace-pre">
              © 2025 VMS Holdings Inc. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OfferingPage({
  onBack,
  onCardClick,
  initialPlatform,
}: OfferingPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter | null>(null);
  const [currentPlatform, setCurrentPlatform] = useState<PlatformFilter>(initialPlatform || "Oceanlife");
  const [isImageManagerVisible, setIsImageManagerVisible] = useState(false);

  const handleCategoryChange = (category: CategoryFilter | null) => {
    setSelectedCategory(category);
  };

  const handlePlatformChange = (platform: PlatformFilter) => {
    setCurrentPlatform(platform);
    // 플랫폼이 변경되면 카테고리 선택 초기화
    setSelectedCategory(null);
  };

  const handleToggleImageManager = () => {
    setIsImageManagerVisible(!isImageManagerVisible);
  };

  return (
    <div className="bg-white relative min-h-screen w-full">
      <div className="content-stretch flex flex-col items-start justify-start w-full">
        <HeroSection onBack={onBack} />
        <IndustryFilter 
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          selectedPlatform={currentPlatform}
        />
        <ContentGrid
          onCardClick={onCardClick}
          initialPlatform={initialPlatform}
          selectedCategory={selectedCategory}
          onPlatformChange={handlePlatformChange}
        />
        <Footer />
      </div>

      {/* Image Management Panel */}
      <ImageManagementPanel
        isVisible={isImageManagerVisible}
        onToggleVisibility={handleToggleImageManager}
      />
    </div>
  );
}