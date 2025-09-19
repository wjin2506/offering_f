import { useState, useRef, useCallback } from 'react';
import { X, Upload, Link, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { toast } from "sonner@2.0.3";
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ImageUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImageAdd: (imageUrl: string) => void;
  cardTitle: string;
}

export function ImageUploadModal({ isOpen, onClose, onImageAdd, cardTitle }: ImageUploadModalProps) {
  const [imageUrl, setImageUrl] = useState('');
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUrlChange = useCallback((url: string) => {
    setImageUrl(url);
    setPreviewError(false);
    
    if (url.trim()) {
      setIsPreviewLoading(true);
    }
  }, []);

  const handleImageLoad = useCallback(() => {
    setIsPreviewLoading(false);
    setPreviewError(false);
  }, []);

  const handleImageError = useCallback(() => {
    setIsPreviewLoading(false);
    setPreviewError(true);
  }, []);

  const handleUrlSubmit = useCallback(() => {
    if (!imageUrl.trim()) {
      toast.error('이미지 URL을 입력해주세요.');
      return;
    }

    if (previewError) {
      toast.error('유효하지 않은 이미지 URL입니다.');
      return;
    }

    onImageAdd(imageUrl.trim());
    setImageUrl('');
    onClose();
  }, [imageUrl, previewError, onImageAdd, onClose]);

  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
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

    setIsUploading(true);

    // 파일을 데이터 URL로 변환
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      onImageAdd(dataUrl);
      setIsUploading(false);
      onClose();
    };
    reader.onerror = () => {
      toast.error('파일을 읽는데 실패했습니다.');
      setIsUploading(false);
    };
    reader.readAsDataURL(file);

    // 입력 값 리셋
    event.target.value = '';
  }, [onImageAdd, onClose]);

  const handleRandomImage = useCallback(() => {
    const categories = [
      'business', 'technology', 'maritime', 'ocean', 'ship', 
      'digital', 'analytics', 'healthcare', 'innovation', 'professional'
    ];
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const randomSeed = Math.floor(Math.random() * 1000);
    const randomUrl = `https://source.unsplash.com/800x500/?${randomCategory}&sig=${randomSeed}`;
    
    onImageAdd(randomUrl);
    onClose();
  }, [onImageAdd, onClose]);

  const handleClose = useCallback(() => {
    setImageUrl('');
    setPreviewError(false);
    setIsPreviewLoading(false);
    onClose();
  }, [onClose]);

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>이미지 추가</DialogTitle>
          <DialogDescription>{cardTitle}에 새 이미지를 추가합니다.</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="url" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="url" className="flex items-center gap-2">
              <Link className="size-4" />
              URL
            </TabsTrigger>
            <TabsTrigger value="file" className="flex items-center gap-2">
              <Upload className="size-4" />
              파일
            </TabsTrigger>
            <TabsTrigger value="random" className="flex items-center gap-2">
              <ImageIcon className="size-4" />
              랜덤
            </TabsTrigger>
          </TabsList>

          <TabsContent value="url" className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="image-url">이미지 URL</Label>
              <Input
                id="image-url"
                placeholder="https://example.com/image.jpg"
                value={imageUrl}
                onChange={(e) => handleUrlChange(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Preview */}
            {imageUrl.trim() && (
              <div className="space-y-2">
                <Label>미리보기</Label>
                <div className="relative w-full h-40 bg-gray-100 rounded-lg overflow-hidden">
                  {isPreviewLoading && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                    </div>
                  )}
                  
                  {previewError && (
                    <div className="absolute inset-0 flex items-center justify-center text-red-500">
                      <div className="text-center">
                        <AlertCircle className="size-8 mx-auto mb-2" />
                        <p className="text-sm">이미지를 불러올 수 없습니다</p>
                      </div>
                    </div>
                  )}

                  {!previewError && (
                    <ImageWithFallback
                      src={imageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onLoad={handleImageLoad}
                      onError={handleImageError}
                    />
                  )}
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={handleClose}>
                취소
              </Button>
              <Button 
                onClick={handleUrlSubmit}
                disabled={!imageUrl.trim() || previewError || isPreviewLoading}
              >
                추가하기
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="file" className="space-y-4">
            <div className="space-y-2">
              <Label>파일 선택</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <ImageIcon className="size-12 mx-auto text-gray-400 mb-4" />
                <p className="text-sm text-gray-600 mb-4">
                  클릭하여 이미지 파일을 선택하세요
                </p>
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className="mb-2"
                >
                  {isUploading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      업로드 중...
                    </>
                  ) : (
                    <>
                      <Upload className="size-4 mr-2" />
                      파일 선택
                    </>
                  )}
                </Button>
                <p className="text-xs text-gray-500">
                  JPG, PNG, GIF (최대 5MB)
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <Button variant="outline" onClick={handleClose}>
                취소
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="random" className="space-y-4">
            <div className="text-center py-8">
              <ImageIcon className="size-16 mx-auto text-blue-500 mb-4" />
              <h3 className="font-medium text-gray-900 mb-2">
                고품질 랜덤 이미지
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Unsplash에서 제공하는 고품질 이미지를 랜덤으로 추가합니다
              </p>
              
              <div className="flex justify-center gap-2">
                <Button variant="outline" onClick={handleClose}>
                  취소
                </Button>
                <Button onClick={handleRandomImage}>
                  <ImageIcon className="size-4 mr-2" />
                  랜덤 이미지 추가
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}