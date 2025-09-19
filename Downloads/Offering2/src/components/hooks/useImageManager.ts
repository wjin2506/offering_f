import { useState, useCallback, useEffect } from 'react';
import { toast } from "sonner@2.0.3";
import newThumbnail1 from "figma:asset/8501fd35cdd82687f778692528dfea7160589162.png";
import newThumbnail2 from "figma:asset/b7139e5d0c520004354d987a3e1d6f3cb23bd313.png";
import newThumbnail3 from "figma:asset/610efca7505f1799a724a35430d4f1ddbea6e6c3.png";

// 카드별 이미지 데이터 구조
export interface CardImages {
  cardId: number;
  images: string[];
  lastUpdated: number;
}

// 전체 이미지 저장소 구조
interface ImageStore {
  [cardId: number]: CardImages;
}

const STORAGE_KEY = 'vms-card-images';

// 기본 이미지 설정 (각 카드별로 다르게 설정)
const getDefaultImages = (cardId: number): string[] => {
  // ID 102 "개인건강기록(PHR) 등록" 카드는 2개 이미지
  if (cardId === 102) {
    return [newThumbnail2, newThumbnail3];
  }
  
  // 다른 카드들은 3개 이미지
  const baseImages = [newThumbnail1, newThumbnail2, newThumbnail3];
  
  // 카드 ID에 따라 이미지 순서를 다르게 배치
  const rotations = {
    101: [newThumbnail1, newThumbnail2, newThumbnail3],
    103: [newThumbnail3, newThumbnail1, newThumbnail2],
    104: [newThumbnail2, newThumbnail3, newThumbnail1],
    105: [newThumbnail1, newThumbnail3, newThumbnail2],
    106: [newThumbnail2, newThumbnail1, newThumbnail3],
    107: [newThumbnail3, newThumbnail2, newThumbnail1],
    108: [newThumbnail1, newThumbnail2, newThumbnail3],
    // WISER cards (201-207)
    201: [newThumbnail2, newThumbnail3, newThumbnail1],
    202: [newThumbnail3, newThumbnail1, newThumbnail2],
    203: [newThumbnail1, newThumbnail3, newThumbnail2],
    204: [newThumbnail2, newThumbnail1, newThumbnail3],
    205: [newThumbnail3, newThumbnail2, newThumbnail1],
    206: [newThumbnail1, newThumbnail2, newThumbnail3],
    207: [newThumbnail2, newThumbnail3, newThumbnail1],
    // SIM cards (301-308)
    301: [newThumbnail3, newThumbnail1, newThumbnail2],
    302: [newThumbnail1, newThumbnail3, newThumbnail2],
    303: [newThumbnail2, newThumbnail1, newThumbnail3],
    304: [newThumbnail3, newThumbnail2, newThumbnail1],
    305: [newThumbnail1, newThumbnail2, newThumbnail3],
    306: [newThumbnail2, newThumbnail3, newThumbnail1],
    307: [newThumbnail3, newThumbnail1, newThumbnail2],
    308: [newThumbnail1, newThumbnail3, newThumbnail2],
  };
  
  return (rotations as any)[cardId] || baseImages;
};

// 로컬 스토리지에서 데이터 로드
const loadImageStore = (): ImageStore => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch (error) {
    console.warn('Failed to load image store:', error);
    return {};
  }
};

// 로컬 스토리지에 데이터 저장
const saveImageStore = (store: ImageStore) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (error) {
    console.warn('Failed to save image store:', error);
  }
};

export function useImageManager() {
  const [imageStore, setImageStore] = useState<ImageStore>(loadImageStore);

  // 상태 변경 시 로컬 스토리지에 저장 및 이벤트 발생
  useEffect(() => {
    saveImageStore(imageStore);
    // 커스텀 이벤트를 발생시켜 다른 컴포넌트에게 변경사항 알림
    window.dispatchEvent(new CustomEvent('vms-images-updated'));
  }, [imageStore]);

  // 카드의 이미지 목록 가져오기
  const getCardImages = useCallback((cardId: number): string[] => {
    const cardData = imageStore[cardId];
    if (cardData && cardData.images.length > 0) {
      return cardData.images;
    }
    return getDefaultImages(cardId);
  }, [imageStore]);

  // 카드의 첫 번째 이미지 가져오기 (썸네일용)
  const getCardThumbnail = useCallback((cardId: number): string => {
    const images = getCardImages(cardId);
    return images[0] || newThumbnail1;
  }, [getCardImages]);

  // 이미지 추가
  const addImage = useCallback((cardId: number, imageUrl: string) => {
    setImageStore(prev => {
      const currentImages = prev[cardId]?.images || getDefaultImages(cardId);
      
      // 이미 있는 이미지는 추가하지 않음
      if (currentImages.includes(imageUrl)) {
        toast.error('이미 추가된 이미지입니다.');
        return prev;
      }

      // 최대 5개까지만 허용
      if (currentImages.length >= 5) {
        toast.error('최대 5개의 이미지만 추가할 수 있습니다.');
        return prev;
      }

      const newImages = [...currentImages, imageUrl];
      
      return {
        ...prev,
        [cardId]: {
          cardId,
          images: newImages,
          lastUpdated: Date.now()
        }
      };
    });

    toast.success('이미지가 추가되었습니다!');
  }, []);

  // 이미지 삭제
  const removeImage = useCallback((cardId: number, imageIndex: number) => {
    setImageStore(prev => {
      const currentImages = prev[cardId]?.images || getDefaultImages(cardId);
      
      // 최소 1개는 유지
      if (currentImages.length <= 1) {
        toast.error('최소 1개의 이미지는 유지해야 합니다.');
        return prev;
      }

      const newImages = currentImages.filter((_, index) => index !== imageIndex);
      
      return {
        ...prev,
        [cardId]: {
          cardId,
          images: newImages,
          lastUpdated: Date.now()
        }
      };
    });

    toast.success('이미지가 삭제되었습니다!');
  }, []);

  // 이미지 순서 변경
  const reorderImages = useCallback((cardId: number, fromIndex: number, toIndex: number) => {
    setImageStore(prev => {
      const currentImages = prev[cardId]?.images || getDefaultImages(cardId);
      const newImages = [...currentImages];
      
      // 배열 요소 위치 변경
      const [movedItem] = newImages.splice(fromIndex, 1);
      newImages.splice(toIndex, 0, movedItem);
      
      return {
        ...prev,
        [cardId]: {
          cardId,
          images: newImages,
          lastUpdated: Date.now()
        }
      };
    });

    toast.success('이미지 순서가 변경되었습니다!');
  }, []);

  // 이미지 교체
  const replaceImage = useCallback((cardId: number, imageIndex: number, newImageUrl: string) => {
    setImageStore(prev => {
      const currentImages = prev[cardId]?.images || getDefaultImages(cardId);
      const newImages = [...currentImages];
      newImages[imageIndex] = newImageUrl;
      
      return {
        ...prev,
        [cardId]: {
          cardId,
          images: newImages,
          lastUpdated: Date.now()
        }
      };
    });

    toast.success('이미지가 교체되었습니다!');
  }, []);

  // 카드 이미지 초기화 (기본값으로 복원)
  const resetCardImages = useCallback((cardId: number) => {
    setImageStore(prev => {
      const newStore = { ...prev };
      delete newStore[cardId];
      return newStore;
    });

    toast.success('이미지가 기본값으로 복원되었습니다!');
  }, []);

  // 모든 이미지 데이터 초기화
  const resetAllImages = useCallback(() => {
    setImageStore({});
    localStorage.removeItem(STORAGE_KEY);
    toast.success('모든 이미지가 기본값으로 복원되었습니다!');
  }, []);

  // 카드에 커스텀 이미지가 있는지 확인
  const hasCustomImages = useCallback((cardId: number): boolean => {
    return cardId in imageStore;
  }, [imageStore]);

  // 커스텀 이미지가 있는 카드 개수
  const getCustomCardsCount = useCallback((): number => {
    return Object.keys(imageStore).length;
  }, [imageStore]);

  // 이미지 데이터 내보내기
  const exportImageData = useCallback(() => {
    const exportData = {
      timestamp: new Date().toISOString(),
      version: '1.0',
      data: imageStore
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `vms-image-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    toast.success('이미지 데이터가 다운로드되었습니다!');
  }, [imageStore]);

  // 이미지 데이터 가져오기
  const importImageData = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importData = JSON.parse(e.target?.result as string);
        if (importData && importData.data) {
          setImageStore(importData.data);
          toast.success('이미지 데이터가 성공적으로 가져와졌습니다!');
        } else {
          toast.error('올바르지 않은 데이터 파일입니다.');
        }
      } catch (error) {
        toast.error('파일을 읽는데 실패했습니다.');
      }
    };
    reader.readAsText(file);
  }, []);

  return {
    // 조회 함수
    getCardImages,
    getCardThumbnail,
    hasCustomImages,
    getCustomCardsCount,
    
    // 편집 함수
    addImage,
    removeImage,
    reorderImages,
    replaceImage,
    
    // 관리 함수
    resetCardImages,
    resetAllImages,
    exportImageData,
    importImageData,
    
    // 직접 접근
    imageStore
  };
}