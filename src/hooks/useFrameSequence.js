import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useFrameSequence = ({ basePath, totalFrames }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const imagesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    // 🔧 FIX 1: Set canvas to viewport size (responsive)
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();

    const frameCount = totalFrames;
    const images = [];
    let loadedImages = 0;

    // Preload images
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = `${basePath}/ezgif-frame-${String(i).padStart(3, '0')}.jpg`;
      img.onload = () => {
        loadedImages++;
        if (loadedImages === frameCount) {
          setImagesLoaded(true);
        }
      };
      images.push(img);
    }

    imagesRef.current = images;

    // 🔧 FIX 2: Render with aspect ratio preservation
    const render = (index) => {
      if (images[index] && images[index].complete) {
        const img = images[index];
        
        // Clear canvas
        context.clearRect(0, 0, canvas.width, canvas.height);
        
        // Calculate aspect ratio fit (cover)
        const imgRatio = img.width / img.height;
        const canvasRatio = canvas.width / canvas.height;
        
        let drawWidth, drawHeight, offsetX, offsetY;
        
        if (canvasRatio > imgRatio) {
          // Canvas is wider - fit to width
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          // Canvas is taller - fit to height
          drawHeight = canvas.height;
          drawWidth = canvas.height * imgRatio;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        }
        
        // Draw image centered and scaled
        context.drawImage(
          img,
          offsetX,
          offsetY,
          drawWidth,
          drawHeight
        );
      }
    };

    // Initial render
    render(0);

    // GSAP ScrollTrigger animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=300%',
        scrub: 1,
        pin: true,
      },
    });

    tl.to(
      {},
      {
        onUpdate: function() {
          const progress = this.progress();
          const frameIndex = Math.min(
            Math.floor(progress * frameCount),
            frameCount - 1
          );
          render(frameIndex);
        },
      }
    );

    // 🔧 FIX 3: Handle window resize
    const handleResize = () => {
      setCanvasSize();
      
      // Re-render current frame after resize
      const currentProgress = tl.scrollTrigger?.progress || 0;
      const frameIndex = Math.min(
        Math.floor(currentProgress * frameCount),
        frameCount - 1
      );
      render(frameIndex);
      
      // Refresh ScrollTrigger
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [basePath, totalFrames]);

  return {
    canvasRef,
    containerRef,
    imagesLoaded,
  };
};