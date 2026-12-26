import React, { useState, useEffect } from "react";
import { imgDims } from "@/utils/imageDims";
import { srcSetFor } from "@/utils/responsiveImage";
import { useImageMaximizer } from "@/context/ImageMaximizerContext";
import { shouldShowEditingControls } from "@/utils/devModeDetection";
import ImageOverlay from "./image/ImageOverlay";
import ImageErrorFallback from "./image/ImageErrorFallback";
import EditableCaption from "../caption/EditableCaption";
import AnnotatedImage from "../case-study/AnnotatedImage";
import { ImageAnnotation } from "@/data/structuredCaseStudies";

interface MaximizableImageProps {
  src: string;
  alt: string;
  caption?: string;
  annotations?: ImageAnnotation[];
  imageList?: string[];
  currentIndex?: number;
  priority?: boolean;
  className?: string;
  projectId?: string;
  hideEditButton?: boolean;
  allowRemove?: boolean;
  onImageReplace?: (newSrc: string) => void;
  onImageRemove?: () => void;
  width?: number;
  height?: number;
  aspectRatio?: string;
  fit?: 'cover' | 'contain';
}

const MaximizableImage: React.FC<MaximizableImageProps> = ({
  src,
  alt,
  caption,
  annotations,
  imageList = [src],
  currentIndex = 0,
  priority = false,
  className = "",
  projectId,
  hideEditButton = false,
  allowRemove = false,
  onImageReplace,
  onImageRemove,
  width,
  height,
  aspectRatio,
  fit = 'cover',
}) => {
  const { maximizeImage } = useImageMaximizer();
  const [isHovered, setIsHovered] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [imageError, setImageError] = useState(false);
  const showEditingControls = shouldShowEditingControls();
  
  
  // Only update source if prop actually changes
  useEffect(() => {
    if (src !== currentSrc && src) {
      console.log('🔄 MaximizableImage: Source updated from prop:', src);
      setCurrentSrc(src);
      setImageError(false);
    }
  }, [src]);

  const handleMaximize = () => {
    if (imageError) return;
    // Every section used to pass only its own images, so prev/next was trapped
    // inside whichever section you happened to click in — you could not walk a
    // case study end to end. Each MaximizableImage already stamps the element
    // with data-image-src, so reading them back in DOM order gives the whole
    // case study in the order it appears on the page, with no prop drilling and
    // nothing for a new section to remember to wire up.
    const onPage = Array.from(
      document.querySelectorAll<HTMLElement>("[data-image-src]")
    ).map((el) => el.getAttribute("data-image-src") || "");
    const pageList = onPage.filter(Boolean);
    const indexOnPage = pageList.indexOf(currentSrc);
    if (pageList.length > 1 && indexOnPage !== -1) {
      maximizeImage(currentSrc, caption || alt, pageList, indexOnPage);
    } else {
      maximizeImage(currentSrc, caption || alt, imageList, currentIndex);
    }
  };

  const handleImageKeypress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleMaximize();
    }
  };



  const handleImageError = () => {
    console.error('❌ Image failed to load:', currentSrc);
    setImageError(true);
  };

  const handleImageLoad = () => {
    console.log('✅ Image loaded successfully:', currentSrc.substring(0, 50) + '...');
    setImageError(false);
  };

  const imageTitle = alt || 'Image';
  const isLoomVideo = currentSrc.includes('loom.com/share/');

  const getEmbedUrl = (url: string) => {
    if (isLoomVideo) {
      const videoId = url.split('loom.com/share/')[1]?.split('?')[0];
      return `https://www.loom.com/embed/${videoId}`;
    }
    return url;
  };

  // Handle placeholder images
  if (currentSrc === "placeholder") {
    return (
      <figure 
        className={`relative group overflow-hidden w-full max-w-full ${className}`}

        style={aspectRatio ? { aspectRatio } : undefined}
      >
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg bg-gradient-to-br from-gray-100 to-gray-200">
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            <h3 className="text-xl md:text-2xl font-semibold text-gray-700 mb-4 max-w-md">
              {alt}
            </h3>
            <p className="text-sm text-gray-500 font-medium">
              Placeholder — replace with final image
            </p>
          </div>
          <div className="absolute inset-0 opacity-5 bg-gradient-to-r from-transparent via-white to-transparent"></div>
        </div>
        {caption && (
          <EditableCaption 
            imageSrc={currentSrc} 
            initialCaption={caption} 
            projectId={projectId} 
            variant="default"
            size="xs"
            alignment="center"
          />
        )}
      </figure>
    );
  }

  // Annotations temporarily hidden - fallback to regular image
  // if (annotations && annotations.length > 0) {
  //   return (
  //     <figure 
  //       className={`relative group overflow-hidden w-full max-w-full ${className}`}
  //
  //
  //       style={aspectRatio ? { aspectRatio } : undefined}
  //     >
  //       <AnnotatedImage
  //         src={currentSrc}
  //         alt={alt}
  //         annotations={annotations}
  //         className="w-full h-auto"
  //       />
  //       <EditableCaption 
  //         imageSrc={currentSrc} 
  //         initialCaption={caption || ''} 
  //         projectId={projectId} 
  //         variant="default"
  //         size="xs"
  //         alignment="center"
  //       />
  //     </figure>
  //   );
  // }

  // We only know an image's shape if the caller told us. The old default was a
  // hard 16/9 box plus object-fit:cover, so anything that wasn't 16:9 got
  // silently cropped to fit: device mockups lost their edges, 1.60-ratio
  // screenshots lost ~10% top and bottom, and a 0.46-ratio phone screenshot
  // (zocdoc-signup.png) was shaved down to a horizontal sliver. When the shape
  // Callers almost never pass width/height, which is why 14 of 15 images on a
  // case study shipped without them. Fall back to the measured intrinsic size.
  const measured = imgDims(currentSrc);
  const resolvedWidth = width ?? measured.width;
  const resolvedHeight = height ?? measured.height;

  // is unknown, let the image set its own height instead of cutting it to a
  // guess. Callers that declare aspectRatio or width+height still get a
  // reserved box, and cover can't crop there because the box matches.
  const knownAspectRatio =
    aspectRatio ?? (resolvedWidth && resolvedHeight ? `${resolvedWidth} / ${resolvedHeight}` : undefined);
  const resolvedFit = knownAspectRatio ? fit : 'contain';

  return (
    <figure 
      className={`relative group overflow-hidden w-full max-w-full ${className}`} 
      onMouseEnter={() => setIsHovered(true)} 
      onMouseLeave={() => setIsHovered(false)}
      /* Cap at the source's own width. Sections render at 1120-1200px, so a
         small asset was being blown up to fill the slot — soft and giant, which
         is the one thing Hiram has never wanted. */
      style={resolvedWidth ? { maxWidth: resolvedWidth, marginInline: 'auto' } : undefined}
    >
      {/* The reserved box holds the picture only. It used to be the <figure>
          itself, which also contains the caption: the image filled the box, the
          caption landed 49-108px below its edge, and overflow-hidden cut it
          off. Every case-study caption was in the page and none could be seen.

         The 70vh cap has to sit on the box as well as on the <img>, or the two
         disagree and the difference ships as dead space. A 2197x4008 sheet at
         1120px wide reserves 2043px of aspect-ratio box while the image inside
         stops at 70vh (630px), leaving 1413px of blank page under it on
         /project/dae-search — plus six more across catchbuddy,
         business-management and herbalink. Capping the figure changes nothing
         about what gets painted; it just stops reserving room for pixels the
         image was never going to draw. */}
      <div
        /* This box clips to the picture's edge, so the site's focus outline,
           drawn outside the <img>, was cut off entirely: every case-study
           image took keyboard focus with nothing to show for it. The ring is
           painted inside the box, blue with a white line so it reads on light
           and dark pictures alike. */
        className="relative overflow-hidden w-full cursor-pointer after:pointer-events-none after:absolute after:inset-0 after:rounded-lg has-[:focus-visible]:after:content-[''] has-[:focus-visible]:after:shadow-[inset_0_0_0_3px_hsl(var(--ring)),inset_0_0_0_5px_white]"
        style={knownAspectRatio ? { aspectRatio: knownAspectRatio, maxHeight: '70vh' } : undefined}
      >

      {imageError ? (
        <ImageErrorFallback showEditingControls={showEditingControls} originalSrc={currentSrc} />
      ) : isLoomVideo ? (
        <iframe 
          src={getEmbedUrl(currentSrc)} 
          title={imageTitle} 
          loading="lazy"
          className="w-full h-full transition-transform duration-300 group-hover:scale-105" 
          frameBorder="0" 
          allowFullScreen 
          onLoad={handleImageLoad}
          style={{
            transition: 'opacity 0.3s ease',
            display: 'block',
            maxWidth: '100%',
            maxHeight: '70vh'
          }} 
        />
      ) : (
        <img 
          src={currentSrc} 
          /* `sizes` has been on this tag for months with no srcSet to choose
             from, so every figure shipped its 1536px original. Measured on a
             375px phone on 2026-12-04, /project/herbalink delivered 1,737 KB
             that way, eight figures at 2.3-2.75x the painted size.

             Safe for the lightbox: handleMaximize passes `currentSrc`, the
             state value, not whichever candidate the browser picked, so
             clicking a figure still opens the full-size file. */
          srcSet={srcSetFor(currentSrc)}
          alt={alt} 
          title={imageTitle} 
          width={resolvedWidth}
          height={resolvedHeight}
          /* Measured on /project/herbalink, widest figure per viewport:
                375 -> 343    768 -> 720    1024 -> 929    1440 -> 1200
             i.e. about 94vw until the layout caps it near 1200. The old value
             said 70vw above 1200px, which is 1008 where the box is 1200 — it
             had never mattered because there was no srcSet. 92vw at 375 asks
             for 690 device px and lands on the 700 copy; 100vw asked for 750
             and pulled the 1100. */
          sizes="(max-width: 1024px) 92vw, 1200px"
          loading={priority ? "eager" : "lazy"} 
          onClick={handleMaximize} 
          onKeyDown={handleImageKeypress} 
          onError={handleImageError} 
          onLoad={handleImageLoad}
          data-image-src={currentSrc} 
          data-project-id={projectId} 
          tabIndex={0} 
          role="button" 
          /* Was "Click to view ${alt} in full screen". Two things wrong with
             that as an accessible name: it names a mouse, which is the one
             input this control does not require (it has onKeyDown, and a
             touch user taps), and it promises full screen when what opens is
             an in-page lightbox. A name should say what the thing is, not
             which device to use on it. */
          aria-label={`View ${alt} full size`}
          style={{
            transition: 'opacity 0.3s ease',
            display: 'block',
            width: '100%',
            height: resolvedFit === 'contain' ? 'auto' : '100%',
            maxWidth: '100%',
            imageRendering: 'crisp-edges',
            filter: 'contrast(1.03) saturate(1.02) brightness(1.01)',
            maxHeight: '70vh',
            objectFit: resolvedFit,
            /* When the 70vh cap crops a tall sheet, keep its top: centred, the
               DAE style guide opened halfway through a row of illustrations. */
            objectPosition: resolvedHeight > resolvedWidth ? 'top' : undefined
          }} 
          className={`w-full max-w-full image-high-quality image-drop-shadow ${resolvedFit === 'contain' ? 'h-auto object-contain' : 'h-full object-cover'} transition-transform duration-300 group-hover:scale-105`} 
        />
      )}
      
      <ImageOverlay
        isHovered={isHovered}
        imageError={imageError}
      />
      </div>

      {/* Authored captions only. Without one, EditableCaption falls back to a
          canned line ("Application dashboard interface."), which is not true of
          most of these images. */}
      {caption && (
        <EditableCaption 
          imageSrc={currentSrc} 
          initialCaption={caption} 
          projectId={projectId} 
          variant="default"
          size="xs"
          alignment="center"
        />
      )}
    </figure>
  );
};

export default MaximizableImage;
