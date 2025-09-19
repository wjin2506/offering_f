import { useState, useEffect, useCallback } from 'react';
import { toast } from "sonner@2.0.3";
import svgPaths from "../imports/svg-6gnj1tqmul";
import scrollSvgPaths from "../imports/svg-61u6jestkc";
import newThumbnail1 from "figma:asset/8501fd35cdd82687f778692528dfea7160589162.png";
import newThumbnail2 from "figma:asset/b7139e5d0c520004354d987a3e1d6f3cb23bd313.png";
import newThumbnail3 from "figma:asset/610efca7505f1799a724a35430d4f1ddbea6e6c3.png";
import { CARD_DATA, CardData, getCardFirstImage } from './OfferingPage';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useImageManager } from './hooks/useImageManager';
import { ImageManagementPanel } from './ImageManagementPanel';

interface OfferingDetailProps {
  cardData: CardData;
  onBack: () => void;
  onCardClick: (data: CardData) => void;
}

function Background1() {
  return (
    <div className="absolute inset-[-50.04%_-386.6%_-231.22%_-166.6%]" data-name="background">
      <div className="absolute inset-[-74.94%_-43.74%_-46.84%_-27.34%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 313 237">
          <g id="background">
            <g filter="url(#filter0_f_3_999)" id="Ellipse 14" opacity="0.8">
              <path d={svgPaths.p22ac7e00} fill="var(--fill-0, #3E48E5)" />
            </g>
            <g filter="url(#filter1_f_3_999)" id="Ellipse 13" opacity="0.8">
              <path d={svgPaths.p3c4853b0} fill="var(--fill-0, #007DF0)" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="198.825" id="filter0_f_3_999" width="217.76" x="-0.000427246" y="37.9281">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_3_999" stdDeviation="25" />
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="233.197" id="filter1_f_3_999" width="277.76" x="35.1373" y="-4.57764e-05">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_3_999" stdDeviation="40" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute inset-[16.6%_15.82%_16.77%_15.82%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 19">
        <g id="Group 7">
          <path d={svgPaths.p5cee80} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p3ba2ef00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.pa5c8680} fill="var(--fill-0, white)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function VmsAppicon512() {
  return (
    <div className="absolute bg-[#007df0] left-0 overflow-clip size-7 top-0" data-name="VMS_Appicon_512">
      <Background1 />
      <Group7 />
    </div>
  );
}

function Appicon() {
  return (
    <div className="overflow-clip relative rounded-[100px] shrink-0 size-7" data-name="Appicon">
      <VmsAppicon512 />
    </div>
  );
}

function Frame1707485067({ platform }: { platform: string }) {
  return (
    <div className="content-stretch flex gap-2.5 items-center justify-start relative shrink-0">
      <Appicon />
      <div className="font-['Inter:Medium',_sans-serif] font-medium leading-[0] not-italic relative shrink-0 text-[#111111] text-[16px] text-nowrap tracking-[-0.4px]">
        <p className="leading-[1.4] whitespace-pre">{platform}</p>
      </div>
    </div>
  );
}

function Text({ title, description }: { title: string; description: string }) {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Regular',_sans-serif] font-normal gap-2.5 items-start justify-start leading-[0] not-italic relative shrink-0 w-full" data-name="Text">
      <div className="relative shrink-0 text-[#111111] text-[34px] tracking-[-0.85px] w-full">
        <p className="leading-[1.2]">{title}</p>
      </div>
      <div className="relative shrink-0 text-[#333333] text-[14px] tracking-[-0.35px] w-full">
        <p className="leading-[1.4]">{description}</p>
      </div>
    </div>
  );
}

function ButtonPrimary({ onRequest }: { onRequest: () => void }) {
  return (
    <button
      onClick={onRequest}
      className="bg-[#152a8c] box-border content-stretch flex gap-2.5 items-center justify-start px-5 py-2 relative rounded-[2px] shrink-0 cursor-pointer hover:bg-[#0f1f73] transition-colors duration-200 active:scale-95" 
      data-name="Button / Primary"
      aria-label="Request this solution"
    >
      <div className="font-['Inter:Regular',_sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[-0.35px]">
        <p className="leading-[1.4] whitespace-pre">Request</p>
      </div>
    </button>
  );
}

function IconSharenetwork() {
  return (
    <div className="relative shrink-0 size-4" data-name="Icon / Sharenetwork">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Sharenetwork">
          <g id="Group 5">
            <path d={scrollSvgPaths.p56d2b80} id="Ellipse 7" stroke="var(--stroke-0, #111111)" />
            <circle cx="11.6667" cy="12.3333" id="Ellipse 8" r="1.83333" stroke="var(--stroke-0, #111111)" />
            <path d={scrollSvgPaths.p12cb0900} id="Ellipse 9" stroke="var(--stroke-0, #111111)" />
            <line id="Line 15" stroke="var(--stroke-0, #111111)" x1="5.72265" x2="9.72265" y1="6.91731" y2="4.25064" />
            <line id="Line 16" stroke="var(--stroke-0, #111111)" transform="matrix(0.83205 0.5547 0.5547 -0.83205 6 9.33333)" x2="4.8074" y1="-0.5" y2="-0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonIcon({ onShare }: { onShare: () => void }) {
  return (
    <button
      onClick={onShare}
      className="bg-white box-border content-stretch flex gap-2.5 items-center justify-start p-[10px] relative rounded-[2px] shrink-0 cursor-pointer hover:bg-gray-50 transition-colors duration-200 active:scale-95" 
      data-name="Button / Icon"
      aria-label="Share this solution"
    >
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[2px]"></div>
      <IconSharenetwork />
    </button>
  );
}

function Button({ cardData }: { cardData: CardData }) {
  const handleRequest = useCallback(async () => {
    try {
      // 솔루션 문의 기능 구현
      const subject = encodeURIComponent(`${cardData.platform} 솔루션 문의: ${cardData.title}`);
      const body = encodeURIComponent(`안녕하세요,

${cardData.title} 솔루션에 대해 자세한 정보를 요청드립니다.

솔루션 정보:
- 플랫폼: ${cardData.platform}
- 카테고리: ${cardData.category}
- 설명: ${cardData.description}

추가적으로 다음 정보를 알고 싶습니다:
- 도입 비용 및 라이선스 정보
- 구현 기간 및 프로세스
- 기술 지원 및 유지보수 정책
- 데모 또는 체험판 제공 여부

연락처:
이름: [귀하의 이름]
회사: [회사명]
연락처: [전화번호]
이메일: [이메일 주소]

감사합니다.`);

      // 이메일 클라이언트 열기
      const mailtoLink = `mailto:solutions@vmsholdings.com?subject=${subject}&body=${body}`;
      window.location.href = mailtoLink;

      // 성공 토스트 표시
      toast.success("문의 이메일이 준비되었습니다!", {
        description: "이메일 클라이언트에서 내용을 확인하고 전송해주세요.",
        duration: 4000,
      });

    } catch (error) {
      console.error('Request error:', error);
      toast.error("문의 요청 중 오류가 발생했습니다.", {
        description: "잠시 후 다시 시도해주세요.",
        duration: 4000,
      });
    }
  }, [cardData]);

  // 클립보드 복사를 위한 강화된 fallback 함수
  const copyToClipboardFallback = useCallback((text: string): Promise<boolean> => {
    return new Promise((resolve) => {
      try {
        // Method 1: Create a temporary textarea element
        const textArea = document.createElement('textarea');
        textArea.value = text;
        
        // Make the textarea invisible and outside viewport
        textArea.style.position = 'fixed';
        textArea.style.top = '0';
        textArea.style.left = '0';
        textArea.style.width = '2em';
        textArea.style.height = '2em';
        textArea.style.padding = '0';
        textArea.style.border = 'none';
        textArea.style.outline = 'none';
        textArea.style.boxShadow = 'none';
        textArea.style.background = 'transparent';
        textArea.style.opacity = '0';
        textArea.style.zIndex = '-1000';
        
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        textArea.setSelectionRange(0, 99999); // For mobile devices
        
        // Try to copy
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) {
          resolve(true);
          return;
        }
      } catch (error) {
        console.warn('Fallback copy method 1 failed:', error);
      }

      try {
        // Method 2: Create a temporary span element with contenteditable
        const span = document.createElement('span');
        span.textContent = text;
        span.style.position = 'fixed';
        span.style.top = '0';
        span.style.left = '0';
        span.style.opacity = '0';
        span.style.pointerEvents = 'none';
        span.contentEditable = 'true';
        
        document.body.appendChild(span);
        
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(span);
        selection?.removeAllRanges();
        selection?.addRange(range);
        
        const successful = document.execCommand('copy');
        document.body.removeChild(span);
        
        if (successful) {
          resolve(true);
          return;
        }
      } catch (error) {
        console.warn('Fallback copy method 2 failed:', error);
      }

      // All methods failed
      resolve(false);
    });
  }, []);

  const handleShare = useCallback(async () => {
    const currentUrl = window.location.href;
    const shareTitle = `${cardData.platform} - ${cardData.title}`;
    const shareText = `${cardData.description}`;

    try {
      // Method 1: Try Web Share API first (mainly for mobile)
      if (navigator.share && typeof navigator.canShare === 'function') {
        const shareData = { title: shareTitle, text: shareText, url: currentUrl };
        if (navigator.canShare(shareData)) {
          await navigator.share(shareData);
          toast.success("공유가 완료되었습니다!", {
            duration: 3000,
          });
          return;
        }
      }

      // Method 2: Try modern Clipboard API (check if available and permissions)
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          // Check if we have permission to write to clipboard
          const permissionStatus = await navigator.permissions?.query({ name: 'clipboard-write' as PermissionName });
          
          if (!permissionStatus || permissionStatus.state === 'granted' || permissionStatus.state === 'prompt') {
            await navigator.clipboard.writeText(currentUrl);
            toast.success("링크가 클립보드에 복사되었습니다!", {
              description: "다른 사람과 공유해보세요.",
              duration: 3000,
            });
            return;
          }
        } catch (clipboardError) {
          console.warn('Clipboard API failed, trying fallback:', clipboardError);
          // Continue to fallback method
        }
      }

      // Method 3: Use enhanced fallback copy method
      const fallbackSuccess = await copyToClipboardFallback(currentUrl);
      
      if (fallbackSuccess) {
        toast.success("링크가 복사되었습니다!", {
          description: "다른 사람과 공유해보세요.",
          duration: 3000,
        });
      } else {
        // Method 4: Show URL to user for manual copy
        toast.info("링크를 수동으로 복사해주세요", {
          description: currentUrl,
          duration: 8000,
          action: {
            label: "다시 시도",
            onClick: () => handleShare(),
          },
        });
      }

    } catch (error) {
      console.error('All share methods failed:', error);
      
      // Final fallback: Show the URL in a toast for manual copying
      toast.info("공유 링크", {
        description: `${currentUrl} - 위 링크를 복사하여 공유해보세요.`,
        duration: 10000,
        action: {
          label: "다시 시도",
          onClick: () => handleShare(),
        },
      });
    }
  }, [cardData, copyToClipboardFallback]);

  return (
    <div className="content-stretch flex gap-2.5 items-center justify-start relative shrink-0" data-name="Button">
      <ButtonPrimary onRequest={handleRequest} />
      <ButtonIcon onShare={handleShare} />
    </div>
  );
}

function Content({ cardData }: { cardData: OfferingDetailProps['cardData'] }) {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-5 grow items-start justify-start min-h-px min-w-px px-0 py-10 relative shrink-0" data-name="Content">
      <Frame1707485067 platform={cardData.platform} />
      <Text title={cardData.title} description={cardData.description} />
      <Button cardData={cardData} />
    </div>
  );
}

function IconChevron() {
  return (
    <div className="relative shrink-0 size-4 z-[1]" data-name="Icon / Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Chevron">
          <path d={svgPaths.p1f0aa1be} id="Vector" stroke="var(--stroke-0, #111111)" />
        </g>
      </svg>
    </div>
  );
}

function Frame1707485068({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
  return (
    <div 
      onClick={disabled ? undefined : onClick}
      className={`box-border content-stretch flex gap-2.5 isolate items-center justify-start p-[10px] relative rounded-[100px] shrink-0 transition-all duration-200 ${
        disabled 
          ? 'opacity-50 cursor-not-allowed' 
          : 'cursor-pointer hover:bg-gray-100 active:scale-95'
      }`}
    >
      <IconChevron />
    </div>
  );
}

function Image({ imageUrl, isTransitioning }: { imageUrl?: string; isTransitioning?: boolean }) {
  return (
    <div className="aspect-[9/5] basis-0 grow min-h-[221.519px] min-w-[400px] overflow-clip relative rounded-[8px] shrink-0" data-name="Image">
      <div 
        className={`absolute bg-[#0000001a] bg-center bg-cover inset-0 transition-all duration-300 ${
          isTransitioning ? 'opacity-70 scale-105' : 'opacity-100 scale-100'
        }`}
        style={{ backgroundImage: `url('${imageUrl}')` }} 
      />
    </div>
  );
}

function IconChevron1() {
  return (
    <div className="relative shrink-0 size-4" data-name="Icon / Chevron">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Chevron">
          <path d={svgPaths.p26bbe340} id="Vector" stroke="var(--stroke-0, #111111)" />
        </g>
      </svg>
    </div>
  );
}

function Frame1707485069({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
  return (
    <div 
      onClick={disabled ? undefined : onClick}
      className={`box-border content-stretch flex gap-2.5 items-center justify-start p-[10px] relative rounded-[100px] shrink-0 transition-all duration-200 ${
        disabled 
          ? 'opacity-50 cursor-not-allowed' 
          : 'cursor-pointer hover:bg-gray-100 active:scale-95'
      }`}
    >
      <IconChevron1 />
    </div>
  );
}

function ImageView({ 
  images, 
  currentIndex, 
  onPrevious, 
  onNext 
}: { 
  images: string[]; 
  currentIndex: number; 
  onPrevious: () => void; 
  onNext: () => void; 
}) {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handlePrevious = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      onPrevious();
      setIsTransitioning(false);
    }, 150);
  };

  const handleNext = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      onNext();
      setIsTransitioning(false);
    }, 150);
  };

  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Image View">
      <Frame1707485068 
        onClick={handlePrevious} 
        disabled={false} 
      />
      <Image 
        imageUrl={images[currentIndex]} 
        isTransitioning={isTransitioning}
      />
      <Frame1707485069 
        onClick={handleNext} 
        disabled={false} 
      />
    </div>
  );
}

function ThumbnailImage({ 
  imageUrl, 
  isActive, 
  onClick 
}: { 
  imageUrl: string; 
  isActive: boolean; 
  onClick: () => void; 
}) {
  return (
    <div 
      onClick={onClick}
      className="aspect-[9/5] w-[90px] overflow-clip relative rounded-[4px] shrink-0 cursor-pointer transition-all duration-200 hover:scale-105" 
      data-name="Image"
    >
      <ImageWithFallback
        src={imageUrl}
        alt="Thumbnail"
        className="absolute inset-0 w-full h-full object-cover rounded-[4px]"
      />
      <div 
        className={`absolute inset-0 rounded-[4px] transition-all duration-200 ${
          isActive ? 'bg-[#0000001a]' : 'bg-[#00000033] hover:bg-[#00000026]'
        }`}
      >
        {isActive && (
          <div aria-hidden="true" className="absolute border border-[#111111] border-solid inset-0 pointer-events-none rounded-[4px]"></div>
        )}
      </div>
    </div>
  );
}

function Frame1707485070({ 
  images, 
  currentIndex, 
  onThumbnailClick 
}: { 
  images: string[]; 
  currentIndex: number; 
  onThumbnailClick: (index: number) => void; 
}) {
  return (
    <div className="content-stretch flex gap-2 items-start justify-center relative shrink-0 w-full">
      {images.map((imageUrl, index) => (
        <ThumbnailImage
          key={index}
          imageUrl={imageUrl}
          isActive={index === currentIndex}
          onClick={() => onThumbnailClick(index)}
        />
      ))}
    </div>
  );
}

function Image4({ cardData }: { cardData: CardData }) {
  const { getCardImages } = useImageManager();
  
  // 이미지 관리 시스템에서 이미지 목록 가져오기
  const images = getCardImages(cardData.id);
  
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = useCallback(() => {
    setCurrentIndex(prev => prev === 0 ? images.length - 1 : prev - 1);
  }, [images.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => prev === images.length - 1 ? 0 : prev + 1);
  }, [images.length]);

  const handleThumbnailClick = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  // 키보드 네비게이션 추가 (무한 루프 지원)
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        handlePrevious();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handlePrevious, handleNext]);

  // 이미지가 변경될 때마다 currentIndex를 리셋
  useEffect(() => {
    if (currentIndex >= images.length) {
      setCurrentIndex(0);
    }
  }, [images.length, currentIndex]);

  return (
    <div className="basis-0 content-stretch flex flex-col gap-5 grow items-end justify-start min-h-px min-w-px relative shrink-0" data-name="Image">
      <ImageView 
        images={images}
        currentIndex={currentIndex}
        onPrevious={handlePrevious}
        onNext={handleNext}
      />
      <Frame1707485070 
        images={images}
        currentIndex={currentIndex}
        onThumbnailClick={handleThumbnailClick}
      />
    </div>
  );
}

function Section({ cardData }: { cardData: OfferingDetailProps['cardData'] }) {
  return (
    <div className="relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#eeeeee] border-[0px_0px_1px] border-solid inset-0 pointer-events-none"></div>
      <div className="relative size-full">
        <div className="box-border content-stretch flex gap-[30px] items-start justify-start pb-20 pt-0 px-[30px] relative w-full">
          <Content cardData={cardData} />
          <Image4 cardData={cardData} />
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col gap-5 items-start justify-start relative shrink-0 text-[#111111] w-full" data-name="Content">
      <div className="font-['Inter:Medium',_sans-serif] font-medium relative shrink-0 text-[18px] tracking-[-0.45px] w-full">
        <p className="leading-[1.4]">Overview</p>
      </div>
      <div className="font-['Inter:Regular',_sans-serif] font-normal leading-[1.4] relative shrink-0 text-[14px] tracking-[-0.35px] w-full">
        <p className="mb-0">해양 산업 분야에서 디지털 혁신을 통해 운영 효율성을 극대화하고 지속 가능한 성장을 실현하는 것은 현대 해양 기업들의 핵심 과제입니다. 이 솔루션은 이러한 요구사항을 충족하기 위해 설계되었습니다.</p>
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">최신 AI 기술과 IoT 센서를 활용하여 실시간 데이터 수집 및 분석이 가능하며, 예측 분석을 통해 사전 예방적 관리를 지원합니다. 또한 클라우드 기반 플랫폼으로 구축되어 확장성과 유연성을 보장합니다.</p>
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">이 솔루션을 통해 운영 비용 절감, 안전성 향상, 환경 규제 준수 등 다양한 혜택을 얻을 수 있습니다.</p>
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">주요 기능:</p>
        <p className="mb-0">&nbsp;</p>
        <p className="mb-0">실시간 모니터링: 선박, 장비, 환경 데이터를 24시간 실시간으로 수집하고 모니터링하여 운영 상황을 완전히 파악할 수 있습니다.</p>
        <p className="mb-0">AI 기반 예측 분석: 머신러닝 알고리즘을 활용하여 장비 고장, 날씨 변화, 수요 변동 등을 사전에 예측하고 대응 방안을 제시합니다.</p>
        <p>통합 관리 시스템: 여러 시스템과 데이터를 하나의 플랫폼에서 통합 관리하여 업무 효율성을 극대화하고 의사결정을 지원합니다.</p>
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#eeeeee] border-[0px_0px_1px] border-solid inset-0 pointer-events-none"></div>
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-10 items-start justify-start leading-[0] not-italic px-[30px] py-[60px] relative w-full">
          <Content1 />
          <div className="font-['Inter:Regular',_sans-serif] font-normal relative shrink-0 text-[#707070] text-[12px] tracking-[-0.3px] w-full">
            <p className="leading-[1.2]">실제 결과와 경험은 다를 수 있습니다. 운영 워크플로우를 배포하려면 개념적 데이터를 조직 데이터로 대체하십시오.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Related Functions 섹션용 카드 컴포넌트
function RelatedCard({ data, onCardClick }: { data: CardData; onCardClick: (data: CardData) => void }) {
  const { getCardThumbnail } = useImageManager();

  const handleCardClick = useCallback((event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    console.log('Related card clicked:', data.title); // 디버깅용 로그
    onCardClick(data);
  }, [data, onCardClick]);

  return (
    <div 
      className="min-h-[200px] w-[280px] relative rounded-[8px] shrink-0 cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 bg-white border-0 p-0"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick(e as any);
        }
      }}
      aria-label={`View details for ${data.title}`}
    >
      <div className="content-stretch flex flex-col items-start justify-start min-h-inherit overflow-clip relative w-full">
        {/* Image */}
        <div className="aspect-[280/140] relative shrink-0 w-full overflow-hidden rounded-t-[8px]">
          <ImageWithFallback
            src={getCardThumbnail(data.id)}
            alt={data.title}
            className="absolute inset-0 w-full h-full object-cover rounded-t-[8px] transition-transform duration-300 ease-in-out hover:scale-110"
          />
          {data.featured && (
            <div className="absolute right-2 size-4 top-2 z-10">
              <div className="absolute inset-[-4.167%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                  <path d="M9 2L11.09 6.26L16 7L12 10.74L13.18 15.74L9 13.5L4.82 15.74L6 10.74L2 7L6.91 6.26L9 2Z" fill="#111111" stroke="white" strokeWidth="2" />
                </svg>
              </div>
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="bg-white relative shrink-0 w-full">
          <div className="relative size-full">
            <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[16px] relative w-full">
              {/* Title and Description */}
              <div className="content-stretch flex flex-col gap-[2px] items-start justify-start leading-[0] not-italic relative shrink-0 w-full">
                <div className="font-['Inter:Medium',_sans-serif] font-medium relative shrink-0 text-[#111111] text-[14px] tracking-[-0.35px] w-full">
                  <p className="leading-[1.4] line-clamp-2">{data.title}</p>
                </div>
                <div className="font-['Inter:Regular',_sans-serif] font-normal min-h-[2.5rem] relative shrink-0 text-[#555555] text-[11px] tracking-[-0.275px] w-full">
                  <p className="leading-[1.4] line-clamp-2">{data.description}</p>
                </div>
              </div>
              
              {/* Category Badge */}
              <div className="bg-[#f7f7f7] box-border content-stretch flex gap-2.5 items-center justify-center px-2 py-1 relative rounded-[50px] shrink-0">
                <div className="font-['Inter:Regular',_sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#555555] text-[9px] text-nowrap uppercase">
                  <p className="leading-[1.2] whitespace-pre">{data.category}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute border border-[rgba(0,0,0,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]"></div>
    </div>
  );
}

// Related Functions 섹션
function RelatedFunctionsSection({ currentCard, onCardClick }: { currentCard: CardData; onCardClick: (data: CardData) => void }) {
  // 현재 카드와 같은 function을 가진 다른 카드들 찾기
  const relatedCards = CARD_DATA.filter(card => {
    // 현재 카드와 다른 카드이면서
    if (card.id === currentCard.id) return false;
    
    // 같은 function을 하나라도 공유하는 카드들
    return card.functions.some(func => currentCard.functions.includes(func));
  }).slice(0, 6); // 최대 6개까지만 표시

  // 관련 카드가 없으면 섹션을 표시하지 않음
  if (relatedCards.length === 0) {
    return null;
  }

  // 기능 이름 매핑
  const getFunctionDisplayName = (func: string) => {
    const mapping: { [key: string]: string } = {
      'Digital_ID': 'Digital ID',
      'Healthcare': 'Healthcare',
      'Shopping': 'Shopping',
      'Career': 'Career',
      'Benefits': 'Benefits',
      'Community': 'Community',
      'Analytics': 'Analytics',
      'Automation': 'Automation',
      'Monitoring': 'Monitoring',
      'Consulting': 'Consulting'
    };
    return mapping[func] || func;
  };

  const sharedFunctions = currentCard.functions.map(getFunctionDisplayName).join(', ');

  const handleCardClick = useCallback((data: CardData) => {
    console.log('RelatedFunctionsSection: Card clicked:', data.title); // 디버깅용 로그
    onCardClick(data);
  }, [onCardClick]);

  return (
    <div className="bg-[#fafafa] relative shrink-0 w-full" data-name="Related Functions Section">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-8 items-start justify-start px-[30px] py-[60px] relative w-full">
          {/* Section Header */}
          <div className="content-stretch flex flex-col gap-3 items-start justify-start relative shrink-0 w-full">
            <div className="font-['Inter:Medium',_sans-serif] font-medium relative shrink-0 text-[#111111] text-[24px] tracking-[-0.6px] w-full">
              <p className="leading-[1.3]">Related Functions</p>
            </div>
            <div className="font-['Inter:Regular',_sans-serif] font-normal relative shrink-0 text-[#666666] text-[14px] tracking-[-0.35px] w-full">
              <p className="leading-[1.4]">Explore other solutions in the <span className="font-medium text-[#111111]">{sharedFunctions}</span> function category</p>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="relative w-full">
            <div 
              className="flex gap-6 items-start justify-start overflow-x-auto pb-4 snap-x snap-mandatory"
              style={{ 
                scrollbarWidth: 'thin', 
                scrollbarColor: '#d1d5db #f3f4f6',
                WebkitOverflowScrolling: 'touch'
              }}
            >
              {relatedCards.map((card) => (
                <div key={card.id} className="flex-none snap-start">
                  <RelatedCard data={card} onCardClick={handleCardClick} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LogoVmsRow() {
  return (
    <div className="h-6 relative shrink-0 w-[147px]" data-name="Logo-VMS-Row">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 147 24">
        <g id="Logo-VMS-Row">
          <path d={scrollSvgPaths.p35ff6d00} fill="var(--fill-0, #111111)" id="vmslogo" />
          <path d={scrollSvgPaths.p2afc100} fill="var(--fill-0, #111111)" id="vmslogo_2" />
        </g>
      </svg>
    </div>
  );
}

function Breadcrumb() {
  return (
    <div className="content-stretch flex font-['Inter:Medium',_sans-serif] font-medium gap-2.5 items-center justify-start leading-[0] not-italic relative shrink-0 text-[#707070] text-[16px] text-nowrap tracking-[-0.4px]" data-name="Breadcrumb">
      <div className="relative shrink-0">
        <p className="leading-[1.4] text-nowrap whitespace-pre">/</p>
      </div>
      <div className="relative shrink-0">
        <p className="leading-[1.4] text-nowrap whitespace-pre">Offering</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#eeeeee] border-[0px_0px_1px] border-solid inset-0 pointer-events-none"></div>
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex gap-2.5 items-center justify-start px-[30px] py-[13px] relative w-full">
          <LogoVmsRow />
          <Breadcrumb />
        </div>
      </div>
    </div>
  );
}

function IconArrowline() {
  return (
    <div className="relative shrink-0 size-4" data-name="Icon / arrowline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / arrowline">
          <path d={scrollSvgPaths.p130a0c00} id="Vector 34" stroke="var(--stroke-0, #111111)" />
        </g>
      </svg>
    </div>
  );
}

function ButtonIcon1({ onBack }: { onBack: () => void }) {
  return (
    <div 
      onClick={onBack}
      className="bg-white box-border content-stretch flex gap-2.5 items-center justify-start p-[10px] relative rounded-[2px] shrink-0 cursor-pointer hover:bg-gray-50 transition-colors" 
      data-name="Button / Icon"
    >
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[2px]"></div>
      <IconArrowline />
    </div>
  );
}

function SubNavigation({ title, onBack, isScrolled, cardData }: { title: string; onBack: () => void; isScrolled: boolean; cardData: CardData }) {
  return (
    <div className="bg-white relative shrink-0 w-full transition-all duration-300" data-name="Sub Navigation">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex gap-5 items-center justify-start p-[20px] relative w-full">
          <ButtonIcon1 onBack={onBack} />
          <div 
            className={`basis-0 font-['Inter:Semi_Bold',_sans-serif] font-semibold grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#111111] text-[16px] tracking-[-0.4px] transition-all duration-300 ${
              isScrolled ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`}
          >
            <p className="leading-[1.4]">{title}</p>
          </div>
          <div 
            className={`transition-all duration-300 ${
              isScrolled ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
            }`}
          >
            <Button cardData={cardData} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Header1({ title, onBack, cardData }: { title: string; onBack: () => void; cardData: CardData }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 100); // 100px 이상 스크롤하면 활성화
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-sm border-b border-gray-200/80" 
      data-name="Header"
      style={{ willChange: 'transform' }}
    >
      <div className="content-stretch flex flex-col items-start justify-start w-full">
        <Header />
        <SubNavigation title={title} onBack={onBack} isScrolled={isScrolled} cardData={cardData} />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="relative shrink-0 w-full" data-name="Footer">
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-start px-20 py-5 relative w-full">
          <div className="font-['Inter:Regular',_sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#111111] text-[14px] text-nowrap tracking-[-0.35px]">
            <p className="leading-[1.4] whitespace-pre">© 2025 VMS Holdings Inc. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container({ cardData, onCardClick }: { cardData: OfferingDetailProps['cardData']; onCardClick: (data: CardData) => void }) {
  return (
    <div className="content-stretch flex flex-col gap-px items-start justify-start pt-[130px] w-full max-w-[1440px] mx-auto" data-name="Container">
      <Section cardData={cardData} />
      <Section1 />
      <RelatedFunctionsSection currentCard={cardData} onCardClick={onCardClick} />
      <Footer />
    </div>
  );
}

export function OfferingDetail({ cardData, onBack, onCardClick }: OfferingDetailProps) {
  const [isImageManagerVisible, setIsImageManagerVisible] = useState(false);

  const handleToggleImageManager = () => {
    setIsImageManagerVisible(!isImageManagerVisible);
  };

  return (
    <div className="bg-white relative w-full min-h-screen" data-name="Desktop / Offering > Detail">
      <Header1 title={cardData.title} onBack={onBack} cardData={cardData} />
      <main className="relative focus:outline-none" tabIndex={-1}>
        <Container cardData={cardData} onCardClick={onCardClick} />
      </main>

      {/* Image Management Panel */}
      <ImageManagementPanel
        isVisible={isImageManagerVisible}
        onToggleVisibility={handleToggleImageManager}
      />
    </div>
  );
}