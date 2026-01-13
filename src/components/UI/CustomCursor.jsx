import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export const CustomCursor = () => {
  const cursorRef = useRef(null)
  
  useEffect(() => {
    document.body.style.cursor = 'none'
    
    const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.3, ease: "power3.out" })
    const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.3, ease: "power3.out" })

    const moveCursor = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
    }

    const hoverScale = () => {
        gsap.to(cursorRef.current, { scale: 1.5, duration: 0.2 })
    }
    const hoverReset = () => {
        gsap.to(cursorRef.current, { scale: 1, duration: 0.2 })
    }
    
    // Add listeners for clickable elements
    const addListeners = () => {
        const clickables = document.querySelectorAll('a, button, .project-card')
        clickables.forEach(el => {
            el.addEventListener('mouseenter', hoverScale)
            el.addEventListener('mouseleave', hoverReset)
        })
        return clickables
    }

    // Wait for DOM to be populated or MutationObserver could be better, but simple timeout/effect usually works
    const clickables = addListeners()

    window.addEventListener("mousemove", moveCursor)

    return () => {
      window.removeEventListener("mousemove", moveCursor)
      clickables.forEach(el => {
        el.removeEventListener('mouseenter', hoverScale)
        el.removeEventListener('mouseleave', hoverReset)
      })
      document.body.style.cursor = 'auto'
    }
  }, [])

  return (
    <div 
      ref={cursorRef} 
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan-400 pointer-events-none z-[9999] translate-x-[-50%] translate-y-[-50%] flex items-center justify-center shadow-[0_0_15px_rgba(0,255,255,0.3)] backdrop-blur-[1px]"
    >
        <div className="w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_5px_cyan]"></div>
    </div>
  )
}
