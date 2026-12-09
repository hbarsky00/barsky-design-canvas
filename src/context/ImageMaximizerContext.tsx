import React, { createContext, useContext, useState, useCallback } from 'react';
import ImageMaximizer from '@/components/project/ImageMaximizer';

interface ImageMaximizerContextType {
  maximizeImage: (image: string, title: string, imageList?: string[], currentIndex?: number) => void;
}

const ImageMaximizerContext = createContext<ImageMaximizerContextType | undefined>(undefined);

export const useImageMaximizer = () => {
  const context = useContext(ImageMaximizerContext);
  if (!context) {
    // Fallback no-op so consumers rendered outside a provider don't crash the page.
    console.warn('useImageMaximizer used outside ImageMaximizerProvider — using no-op fallback.');
    return { maximizeImage: () => {} } as ImageMaximizerContextType;
  }
  return context;
};

interface ImageMaximizerProviderProps {
  children: React.ReactNode;
}

export const ImageMaximizerProvider: React.FC<ImageMaximizerProviderProps> = ({ children }) => {
  const [maximizedImage, setMaximizedImage] = useState<string | null>(null);
  const [maximizedTitle, setMaximizedTitle] = useState("");
  const [imageList, setImageList] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const maximizeImage = useCallback((image: string, title: string, images?: string[], index?: number) => {
    /* Three console.log calls fired here on every lightbox open in
       production -- the image path, its caption and the gallery length,
       printed to the console of every visitor who tapped a case-study figure.
       Debug residue, not instrumentation: nothing reads them, and the
       analytics this site does keep goes through GA4, not the console. */
    setMaximizedImage(image);
    setMaximizedTitle(title);
    
    if (images && images.length > 0) {
      setImageList(images);
      setCurrentIndex(index !== undefined ? index : images.indexOf(image));
    } else {
      setImageList([image]);
      setCurrentIndex(0);
    }
  }, []);
  
  const handleCloseMaximizer = useCallback(() => {
    setMaximizedImage(null);
    setMaximizedTitle("");
    setImageList([]);
    setCurrentIndex(0);
  }, []);
  
  return (
    <ImageMaximizerContext.Provider value={{ maximizeImage }}>
      {children}
      
      {/* Image Maximizer Component */}
      {maximizedImage && (
        <ImageMaximizer
          image={maximizedImage}
          title={maximizedTitle}
          isOpen={!!maximizedImage}
          onClose={handleCloseMaximizer}
          imageList={imageList}
          currentIndex={currentIndex}
        />
      )}
    </ImageMaximizerContext.Provider>
  );
};
