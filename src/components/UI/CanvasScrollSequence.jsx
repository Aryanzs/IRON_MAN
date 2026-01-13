import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const CanvasScrollSequence = ({
  framePath,
  frameCount,
  className = '',
  triggerRef,
  pinSpacing = '400vh' // Default 400vh pin duration
}) => {
  const canvasRef = useRef(null)
  // Store images in a ref to persist across renders without causing re-renders
  const imagesRef = useRef([])
  const [imagesLoaded, setImagesLoaded] = useState(false)

  // Preload images
  useEffect(() => {
    let loadedCount = 0
    const images = []

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image()
      // Use URL constructor for better path handling if needed, but string concat is fine here
      // Expecting standard format: ezgif-frame-XXX.jpg
      const paddedIndex = String(i).padStart(3, '0')
      img.src = `${framePath}ezgif-frame-${paddedIndex}.jpg`
      
      img.onload = () => {
        loadedCount++
        if (loadedCount === frameCount) {
          setImagesLoaded(true)
        }
      }
      images.push(img)
    }
    
    imagesRef.current = images
    
    // Cleanup not strictly necessary for simple image array but good practice if cancelling loads
    return () => {
      imagesRef.current = []
    }
  }, [framePath, frameCount])

  // Setup ScrollTrigger
  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current || !triggerRef?.current) return

    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    const images = imagesRef.current

    // Set initial canvas size
    const updateSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      renderFrame(0) // Re-render current frame on resize
    }

    // Render specific frame
    const renderFrame = (index) => {
      // Clamp index explicitly
      const safeIndex = Math.min(Math.max(index, 0), images.length - 1)
      const img = images[safeIndex]
      
      if (img) {
        // Calculate aspect ratio to cover like object-cover
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height)
        const x = (canvas.width / 2) - (img.width / 2) * scale
        const y = (canvas.height / 2) - (img.height / 2) * scale
        
        context.clearRect(0, 0, canvas.width, canvas.height)
        context.imageSmoothingEnabled = true
        context.imageSmoothingQuality = 'high'
        context.drawImage(img, x, y, img.width * scale, img.height * scale)
      }
    }

    // Initial render
    updateSize()
    window.addEventListener('resize', updateSize)

    const frameObj = { frame: 0 }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top top',
        end: `+=${pinSpacing}`,
        scrub: 0.5, // Add slight smoothing to scrub
        // pin handled by parent usually, but this timeline drives the frame
      }
    })

    tl.to(frameObj, {
      frame: frameCount - 1,
      snap: 'frame',
      ease: 'none',
      onUpdate: () => {
        renderFrame(Math.round(frameObj.frame))
      }
    })

    return () => {
      window.removeEventListener('resize', updateSize)
      tl.kill()
    }
  }, [imagesLoaded, frameCount, pinSpacing, triggerRef])

  return (
    <canvas 
      ref={canvasRef} 
      className={`absolute top-0 left-0 w-full h-full object-cover z-0 ${className}`}
      style={{ filter: 'contrast(1.1) brightness(1.1)' }} // Enhance visuals
    />
  )
}
