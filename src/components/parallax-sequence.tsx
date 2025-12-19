"use client";

import * as React from "react";
import Image from "next/image";

interface ParallaxSequenceProps {
  onProgress: (progress: number) => void;
  onLoaded: () => void;
}

const totalFrames = 200;
const baseUrl = "https://cemtpxnfurshohgrmgqk.supabase.co/storage/v1/object/public/webP%20sequence/frame_";
const fileExtension = "_delay-0.04s.webp";

const getFrameUrl = (frame: number): string => {
  const frameNumber = frame.toString().padStart(3, "0");
  return `${baseUrl}${frameNumber}${fileExtension}`;
};

const ParallaxSequence: React.FC<ParallaxSequenceProps> = ({ onProgress, onLoaded }) => {
  const [imageUrls, setImageUrls] = React.useState<string[]>([]);
  const [currentFrame, setCurrentFrame] = React.useState(1);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const isLoadedRef = React.useRef(false);

  // 1. Generate all image URLs
  React.useEffect(() => {
    const urls = Array.from({ length: totalFrames }, (_, i) => getFrameUrl(i));
    setImageUrls(urls);
  }, []);

  // 2. Preload all images and track progress
  React.useEffect(() => {
    if (imageUrls.length === 0) return;

    let loadedCount = 0;
    
    const checkAllLoaded = () => {
      if (loadedCount === totalFrames && !isLoadedRef.current) {
        isLoadedRef.current = true;
        onLoaded();
      }
    };
    
    imageUrls.forEach((url) => {
      const img = new window.Image();
      img.src = url;
      img.onload = () => {
        loadedCount++;
        const progress = (loadedCount / totalFrames) * 100;
        onProgress(progress);
        checkAllLoaded();
      };
      img.onerror = () => {
        // Still count as "loaded" to not block the UI, even if an image fails
        loadedCount++;
        const progress = (loadedCount / totalFrames) * 100;
        onProgress(progress);
        console.warn(`Failed to load image: ${url}`);
        checkAllLoaded();
      };
    });
  }, [imageUrls, onProgress, onLoaded]);

  // 3. Update frame based on scroll position
  React.useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      
      const { top, height } = scrollContainerRef.current.getBoundingClientRect();
      const scrollableHeight = height - window.innerHeight;
      
      // Avoid division by zero
      if (scrollableHeight <= 0) return;

      let scrollProgress = -top / scrollableHeight;
      scrollProgress = Math.max(0, Math.min(1, scrollProgress));
      
      // Calculate the frame index. We use `totalFrames - 1` because array is 0-indexed.
      const frameIndex = Math.floor(scrollProgress * (totalFrames - 1));
      setCurrentFrame(frameIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Render a single image that changes source
  return (
    <div ref={scrollContainerRef} className="relative h-[200vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden rounded-b-3xl">
        {imageUrls.length > 0 && (
           <Image
            src={imageUrls[currentFrame]}
            alt={`Parallax frame ${currentFrame + 1}`}
            fill
            priority
            className="object-cover"
            unoptimized
          />
        )}
      </div>
    </div>
  );
};

export default ParallaxSequence;
