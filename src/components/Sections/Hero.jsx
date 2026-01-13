import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import hudCircle from '../../assets/hud_circle.png'

export const Hero = () => {
  const containerRef = useRef(null)
  const reactorRef = useRef(null)
  const textRef = useRef(null)
  const lineRef = useRef(null)

  useGSAP(() => {
    const tl = gsap.timeline()

    // 1. Arc Reactor Boot Up
    tl.fromTo(reactorRef.current, 
      { scale: 0, opacity: 0, rotation: -90 },
      { scale: 1, opacity: 1, rotation: 0, duration: 1.5, ease: 'back.out(1.7)' }
    )
    
    // 2. Pulse effect
    .to(reactorRef.current, {
      boxShadow: '0 0 50px rgba(0, 255, 255, 0.8)',
      duration: 0.5,
      yoyo: true,
      repeat: 3
    }, "-=0.5")

    // 3. Line expansion
    .fromTo(lineRef.current, 
      { width: 0, opacity: 0 }, 
      { width: '100%', opacity: 1, duration: 1, ease: 'power2.out' }
    )

    // 4. Text Typing Effect
    .to(textRef.current, {
      text: "SYSTEM ONLINE", // Requires TextPlugin, using fallback
      duration: 1,
      onStart: () => {
        // Fallback or custom text scrambler could go here if plugin missing
        // For now, simple opacity fade in per char is simulated by container reveal
        // But since we don't have TextPlugin imported, let's use clip-path
      },
      clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      ease: 'steps(12)'
    }, "-=0.5")

    // 5. Continuous Rotation
    gsap.to(reactorRef.current, {
      rotation: 360,
      duration: 20,
      repeat: -1,
      ease: 'linear',
      delay: 2
    })

  }, { scope: containerRef })

  return (
    <section ref={containerRef} style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      position: 'relative'
    }}>
      
      {/* Reactor */}
      <div 
        ref={reactorRef}
        style={{
          width: '250px',
          height: '250px',
          borderRadius: '50%',
          backgroundImage: `url(${hudCircle})`,
          backgroundSize: 'cover',
          marginBottom: '2rem',
          boxShadow: '0 0 20px rgba(0, 255, 255, 0.4)'
        }}
      />

      {/* Decorative Line */}
      <div 
        ref={lineRef}
        style={{
          height: '2px',
          background: 'cyan',
          marginBottom: '1rem',
          boxShadow: '0 0 10px cyan'
        }}
      />

      {/* Text */}
      <h1 
        ref={textRef}
        className="tech-text"
        style={{ 
          fontSize: '3rem',
          clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)', // Start hidden
          whiteSpace: 'nowrap'
        }}
      >
        SYSTEM ONLINE
      </h1>
    </section>
  )
}
