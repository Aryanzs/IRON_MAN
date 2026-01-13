import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { CanvasScrollSequence } from '../UI/CanvasScrollSequence'

export const Reactor = () => {
  const containerRef = useRef(null)

  useGSAP(() => {
    // CRITICAL: Pin the section so it stays fixed while frames play
    // This creates the "video player" effect
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: '+=400vh', // Matches the frame count duration
      pin: true,
      scrub: true,
    })
  }, { scope: containerRef })

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-[#0a0a0a] overflow-hidden">
      <CanvasScrollSequence 
        framePath="/frames/reactor/" 
        frameCount={200}
        triggerRef={containerRef}
      />
    </section>
  )
}
