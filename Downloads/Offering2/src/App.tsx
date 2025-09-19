import { useState, useEffect } from 'react';
import { Toaster } from "./components/ui/sonner";
import { OfferingPage, CardData, PlatformFilter } from './components/OfferingPage';
import { OfferingDetail } from './components/OfferingDetail';

type ViewType = 'list' | 'detail';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('list');
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformFilter>('Oceanlife');

  // 상세 페이지로 이동할 때 스크롤을 상단으로 이동 (최초 진입)
  useEffect(() => {
    if (currentView === 'detail') {
      // 즉시 스크롤로 상단 이동 (smooth 대신 instant 사용)
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });

      // 대체 방법으로 직접 스크롤 설정
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      // 포커스를 페이지 상단으로 이동 (접근성 향상)
      // DOM이 완전히 렌더링된 후 실행
      setTimeout(() => {
        // 먼저 main 요소를 찾아보기
        const mainElement = document.querySelector('main[tabindex="-1"]');
        if (mainElement) {
          (mainElement as HTMLElement).focus();
          console.log('Focus set to main element'); // 디버깅용
        } else {
          // main 요소가 없거나 tabindex가 없으면 body에 포커스
          const bodyElement = document.body;
          bodyElement.setAttribute('tabindex', '-1');
          bodyElement.focus();
          bodyElement.removeAttribute('tabindex');
          console.log('Focus set to body element'); // 디버깅용
        }
      }, 50); // 더 짧은 지연시간

      console.log('View changed to detail, scrolling to top'); // 디버깅용
    }
  }, [currentView]);

  // selectedCard가 변경될 때도 스크롤을 상단으로 이동 (Related Functions 카드 클릭 시)
  useEffect(() => {
    if (selectedCard && currentView === 'detail') {
      // 즉시 스크롤로 상단 이동
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });

      // 대체 방법으로 직접 스크롤 설정
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      // 포커스를 페이지 상단으로 이동
      setTimeout(() => {
        const mainElement = document.querySelector('main[tabindex="-1"]');
        if (mainElement) {
          (mainElement as HTMLElement).focus();
          console.log('Focus set to main element (card changed)'); // 디버깅용
        } else {
          const bodyElement = document.body;
          bodyElement.setAttribute('tabindex', '-1');
          bodyElement.focus();
          bodyElement.removeAttribute('tabindex');
          console.log('Focus set to body element (card changed)'); // 디버깅용
        }
      }, 50);

      console.log('Selected card changed, scrolling to top:', selectedCard.title); // 디버깅용
    }
  }, [selectedCard, currentView]);

  const handleBack = () => {
    if (currentView === 'detail') {
      setCurrentView('list');
      setSelectedCard(null);
      // selectedPlatform은 유지하여 해당 플랫폼 페이지로 돌아가기
      
      // 목록으로 돌아갈 때도 스크롤 위치 조정
      setTimeout(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant'
        });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }, 10);
    } else {
      // For now, just reload the page or you could implement navigation logic
      window.location.reload();
    }
  };

  const handleCardClick = (data: CardData) => {
    console.log('Card clicked, changing to detail view:', data.title); // 디버깅용
    setSelectedCard(data);
    setSelectedPlatform(data.platform); // 카드의 플랫폼 정보 저장
    setCurrentView('detail');
  };

  return (
    <div className="min-h-screen w-full">
      {currentView === 'list' ? (
        <OfferingPage 
          onBack={handleBack} 
          onCardClick={handleCardClick} 
          initialPlatform={selectedPlatform}
        />
      ) : (
        selectedCard && (
          <OfferingDetail 
            cardData={selectedCard} 
            onBack={handleBack}
            onCardClick={handleCardClick}
          />
        )
      )}
      <Toaster 
        position="bottom-right"
        richColors
        closeButton
        expand={false}
        visibleToasts={3}
      />
    </div>
  );
}