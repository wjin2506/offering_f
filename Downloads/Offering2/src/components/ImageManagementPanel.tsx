import { useState, useCallback, useRef } from 'react';
import { Settings, Plus, Trash2, ArrowUp, ArrowDown, RotateCcw, Download, Upload, Edit, Eye, EyeOff, Image as ImageIcon, Lock } from 'lucide-react';
import { toast } from "sonner@2.0.3";
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useImageManager } from './hooks/useImageManager';
import { CARD_DATA } from './OfferingPage';
import { ImageUploadModal } from './ImageUploadModal';

interface ImageManagementPanelProps {
  isVisible: boolean;
  onToggleVisibility: () => void;
}

// 관리자 비밀번호 (영문+숫자 조합 8자리)
const ADMIN_PASSWORD = "VMS2025b";

export function ImageManagementPanel({ isVisible, onToggleVisibility }: ImageManagementPanelProps) {
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isPasswordDialogOpen, setIsPasswordDialogOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const importFileRef = useRef<HTMLInputElement>(null);

  const {
    getCardImages,
    getCardThumbnail,
    hasCustomImages,
    getCustomCardsCount,
    addImage,
    removeImage,
    reorderImages,
    replaceImage,
    resetCardImages,
    resetAllImages,
    exportImageData,
    importImageData
  } = useImageManager();

  const customCardsCount = getCustomCardsCount();

  const handlePasswordSubmit = useCallback(() => {
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setIsPasswordDialogOpen(false);
      setPasswordInput('');
      onToggleVisibility();
      toast.success('인증되었습니다', {
        description: '이미지 관리 패널에 접근할 수 있습니다.',
        duration: 2000,
      });
    } else {
      toast.error('비밀번호가 틀렸습니다', {
        description: '올바른 비밀번호를 입력해주세요.',
        duration: 3000,
      });
      setPasswordInput('');
    }
  }, [passwordInput, onToggleVisibility]);

  const handleToggleVisibility = useCallback(() => {
    if (!isVisible && !isAuthenticated) {
      // 패널이 닫혀있고 인증되지 않은 상태면 비밀번호 요구
      setIsPasswordDialogOpen(true);
    } else if (!isVisible && isAuthenticated) {
      // 패널이 닫혀있지만 인증된 상태면 바로 열기
      onToggleVisibility();
    } else {
      // 패널이 열려있으면 닫기
      onToggleVisibility();
      // 5분 후 인증 상태 초기화 (보안을 위해)
      setTimeout(() => {
        setIsAuthenticated(false);
      }, 5 * 60 * 1000); // 5분
    }
  }, [isVisible, isAuthenticated, onToggleVisibility]);

  const handlePasswordDialogClose = useCallback(() => {
    setIsPasswordDialogOpen(false);
    setPasswordInput('');
  }, []);

  const handlePasswordKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handlePasswordSubmit();
    }
  }, [handlePasswordSubmit]);

  const handleAddImage = useCallback(() => {
    if (!selectedCardId || !newImageUrl.trim()) {
      toast.error('카드를 선택하고 이미지 URL을 입력해주세요.');
      return;
    }

    addImage(selectedCardId, newImageUrl.trim());
    setNewImageUrl('');
  }, [selectedCardId, newImageUrl, addImage]);

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedCardId) {
      toast.error('카드를 먼저 선택해주세요.');
      return;
    }

    const file = event.target.files?.[0];
    if (!file) return;

    // 파일 타입 검증
    if (!file.type.startsWith('image/')) {
      toast.error('이미지 파일만 업로드할 수 있습니다.');
      return;
    }

    // 파일 크기 검증 (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('파일 크기는 5MB 이하여야 합니다.');
      return;
    }

    // 파일을 데이터 URL로 변환
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      addImage(selectedCardId, dataUrl);
    };
    reader.readAsDataURL(file);

    // 입력 값 리셋
    event.target.value = '';
  }, [selectedCardId, addImage]);

  const handleImportData = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      importImageData(file);
    }
    // 입력 값 리셋
    event.target.value = '';
  }, [importImageData]);

  const handleRandomImage = useCallback(() => {
    if (!selectedCardId) {
      toast.error('카드를 먼저 선택해주세요.');
      return;
    }

    const categories = ['business', 'technology', 'maritime', 'ocean', 'ship', 'digital', 'analytics', 'healthcare'];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const randomSeed = Math.floor(Math.random() * 1000);
    const randomUrl = `https://source.unsplash.com/800x500/?${randomCategory}&sig=${randomSeed}`;
    
    addImage(selectedCardId, randomUrl);
  }, [selectedCardId, addImage]);

  if (!isVisible) {
    return (
      <>
        <div className="fixed bottom-6 right-6 z-40">
          <Button
            onClick={handleToggleVisibility}
            className="rounded-full w-14 h-14 shadow-lg hover:shadow-xl transition-all duration-300"
            size="lg"
          >
            <Settings className="size-6" />
          </Button>
        </div>

        {/* 비밀번호 입력 다이얼로그 */}
        <Dialog open={isPasswordDialogOpen} onOpenChange={handlePasswordDialogClose}>
          <DialogContent className="sm:max-w-[400px]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Lock className="size-5 text-amber-600" />
                관리자 인증
              </DialogTitle>
              <DialogDescription>
                이미지 관리 기능에 접근하려면 관리자 비밀번호를 입력해주세요.
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-password">비밀번호</Label>
                <Input
                  id="admin-password"
                  type="password"
                  placeholder="비밀번호를 입력하세요"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  onKeyDown={handlePasswordKeyDown}
                  className="w-full"
                  autoFocus
                />
              </div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                <p className="text-sm text-amber-800 mb-2">
                  <span className="font-medium">관리자 전용:</span> 이미지 관리 기능은 관리자만 사용할 수 있습니다.
                </p>
                <p className="text-xs text-amber-700">
                  비밀번호 형식: 영문 + 숫자 조합 8자리
                </p>
              </div>
              
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={handlePasswordDialogClose}>
                  취소
                </Button>
                <Button 
                  onClick={handlePasswordSubmit}
                  disabled={!passwordInput.trim()}
                >
                  확인
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </>
    );
  }

  const selectedCard = selectedCardId ? CARD_DATA.find(card => card.id === selectedCardId) : null;
  const selectedCardImages = selectedCardId ? getCardImages(selectedCardId) : [];

  return (
    <div className="fixed bottom-6 right-6 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 z-40 max-h-[80vh] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center gap-3">
          <Settings className="size-5 text-gray-700" />
          <div>
            <h3 className="font-semibold text-gray-900">이미지 관리</h3>
            <p className="text-xs text-gray-600">
              {customCardsCount > 0 ? `${customCardsCount}개 카드 수정됨` : '기본 이미지 사용 중'}
            </p>
          </div>
        </div>
        <Button
          onClick={handleToggleVisibility}
          variant="ghost"
          size="sm"
          className="hover:bg-gray-200"
        >
          <EyeOff className="size-4" />
        </Button>
      </div>

      {/* Global Controls */}
      <div className="p-4 border-b border-gray-200 space-y-3">
        <div className="flex gap-2">
          <Button
            onClick={resetAllImages}
            variant="outline"
            size="sm"
            className="flex-1 text-xs"
            disabled={customCardsCount === 0}
          >
            <RotateCcw className="size-3 mr-1" />
            전체 복원
          </Button>
          <Button
            onClick={exportImageData}
            variant="outline"
            size="sm"
            className="flex-1 text-xs"
            disabled={customCardsCount === 0}
          >
            <Download className="size-3 mr-1" />
            내보내기
          </Button>
        </div>
        
        <div className="relative">
          <input
            ref={importFileRef}
            type="file"
            accept=".json"
            onChange={handleImportData}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Button
            variant="outline"
            size="sm"
            className="w-full text-xs"
          >
            <Upload className="size-3 mr-1" />
            데이터 가져오기
          </Button>
        </div>
      </div>

      {/* Card Selection */}
      <div className="p-4 border-b border-gray-200">
        <Label className="text-sm font-medium text-gray-700 mb-2 block">
          편집할 카드 선택
        </Label>
        <select
          value={selectedCardId || ''}
          onChange={(e) => setSelectedCardId(e.target.value ? Number(e.target.value) : null)}
          className="w-full p-2 border border-gray-300 rounded-md text-sm"
        >
          <option value="">카드를 선택하세요</option>
          {CARD_DATA.map((card) => (
            <option key={card.id} value={card.id}>
              [{card.platform}] {card.title}
              {hasCustomImages(card.id) ? ' ✅' : ''}
            </option>
          ))}
        </select>
      </div>

      {/* Card Management */}
      {selectedCard && (
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900">
                {selectedCard.title}
              </h4>
              <Button
                onClick={() => resetCardImages(selectedCard.id)}
                variant="outline"
                size="sm"
                disabled={!hasCustomImages(selectedCard.id)}
              >
                <RotateCcw className="size-3 mr-1" />
                복원
              </Button>
            </div>

            {/* Add Image Section */}
            <div className="space-y-3">
              <Button
                onClick={() => setIsUploadModalOpen(true)}
                size="sm"
                className="w-full"
              >
                <Plus className="size-3 mr-2" />
                이미지 추가
              </Button>
            </div>
          </div>

          {/* Image List */}
          <div className="p-4">
            <h5 className="font-medium text-gray-700 mb-3">
              이미지 목록 ({selectedCardImages.length}개)
            </h5>
            <div className="space-y-2">
              {selectedCardImages.map((imageUrl, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg"
                >
                  {/* Thumbnail */}
                  <div className="w-12 h-8 rounded overflow-hidden flex-shrink-0">
                    <ImageWithFallback
                      src={imageUrl}
                      alt={`Image ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-gray-900">
                      이미지 {index + 1}
                      {index === 0 && (
                        <span className="ml-1 text-blue-600">(썸네일)</span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 truncate">
                      {imageUrl.startsWith('data:') ? '업로드된 파일' : imageUrl}
                    </div>
                  </div>

                  {/* Controls */}
                  <div className="flex gap-1">
                    <Button
                      onClick={() => reorderImages(selectedCard.id, index, Math.max(0, index - 1))}
                      variant="ghost"
                      size="sm"
                      disabled={index === 0}
                      className="h-6 w-6 p-0"
                    >
                      <ArrowUp className="size-3" />
                    </Button>
                    <Button
                      onClick={() => reorderImages(selectedCard.id, index, Math.min(selectedCardImages.length - 1, index + 1))}
                      variant="ghost"
                      size="sm"
                      disabled={index === selectedCardImages.length - 1}
                      className="h-6 w-6 p-0"
                    >
                      <ArrowDown className="size-3" />
                    </Button>
                    <Button
                      onClick={() => removeImage(selectedCard.id, index)}
                      variant="ghost"
                      size="sm"
                      disabled={selectedCardImages.length <= 1}
                      className="h-6 w-6 p-0 text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="size-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {selectedCardImages.length === 0 && (
              <div className="text-center py-4 text-gray-500 text-sm">
                이미지가 없습니다.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Help Text */}
      <div className="p-4 bg-blue-50 border-t border-blue-200">
        <h4 className="font-medium text-blue-900 mb-2 text-sm">사용 팁</h4>
        <ul className="text-xs text-blue-800 space-y-1">
          <li>• 첫 번째 이미지가 메인화면 썸네일로 사용됩니다</li>
          <li>• 최대 5개의 이미지까지 추가할 수 있습니다</li>
          <li>• 화살표 버튼으로 이미지 순서를 변경할 수 있습니다</li>
          <li>• 파일 크기는 5MB 이하로 제한됩니다</li>
        </ul>
      </div>

      {/* Image Upload Modal */}
      {selectedCard && (
        <ImageUploadModal
          isOpen={isUploadModalOpen}
          onClose={() => setIsUploadModalOpen(false)}
          onImageAdd={(imageUrl) => addImage(selectedCard.id, imageUrl)}
          cardTitle={selectedCard.title}
        />
      )}
    </div>
  );
}