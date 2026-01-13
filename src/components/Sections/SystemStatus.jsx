import { useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import hologramGlobe from '../../assets/hologram_globe.png'

const TechIcon = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" style={{ display: 'inline-block', margin: '0 1rem', verticalAlign: 'middle' }}>
        <circle cx="20" cy="20" r="18" stroke="cyan" strokeWidth="2" />
        <path d="M20 5V35 M5 20H35" stroke="cyan" strokeWidth="1" strokeDasharray="2 2" />
    </svg>
)

const TechCurve = () => (
    <svg width="100" height="40" viewBox="0 0 100 40" fill="none" style={{ display: 'inline-block', margin: '0 1rem', verticalAlign: 'middle' }}>
        <path d="M0 20C20 20 20 5 40 5C60 5 60 35 80 35H100" stroke="cyan" strokeWidth="2" fill="none" />
    </svg>
)

export const SystemStatus = () => {
  const sectionRef = useRef(null)
  const scrollerRef = useRef(null)
  const [voiceActive, setVoiceActive] = useState(false)

  // Horizontal Scroll Animation
  useGSAP(() => {
    const scroller = scrollerRef.current
    const section = sectionRef.current

    // Calculate the total width to scroll
    const scrollWidth = scroller.scrollWidth - window.innerWidth + 100 // +100 for padding/end buffer

    gsap.to(scroller, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: `+=${scrollWidth}`, // Scroll duration proportional to width
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      }
    })
  }, { scope: sectionRef })

  // Voice Interface
  const activateJarvis = () => {
    if (!window.speechSynthesis) return

    setVoiceActive(true)
    const utterance = new SpeechSynthesisUtterance("I am ready to help, sir. System is online. Tell me what you want to build now.")
    
    const voices = window.speechSynthesis.getVoices()
    const preferredVoice = voices.find(v => v.name.includes("Google") || v.name.includes("Samantha")) || voices[0]
    
    utterance.voice = preferredVoice
    utterance.pitch = 0.8
    utterance.rate = 1.1
    
    utterance.onend = () => setVoiceActive(false)
    
    window.speechSynthesis.speak(utterance)
  }

  return (
    <section ref={sectionRef} style={{ 
      height: '100vh', 
      overflow: 'hidden', 
      display: 'flex', 
      alignItems: 'center',
      background: '#0a0a0a'
    }}>
      
      {/* Horizontal Container */}
      <div ref={scrollerRef} style={{ 
        display: 'flex', 
        alignItems: 'center', 
        whiteSpace: 'nowrap', 
        paddingLeft: '10vw' 
      }}>
        
        {/* Continuous Sentence Flow */}
        <span className="tech-text" style={{ fontSize: '4vw', fontWeight: 'bold' }}>
          SYSTEM ONLINE
        </span>
        
        <TechIcon />
        
        <span className="tech-text" style={{ fontSize: '4vw', fontWeight: 'lighter', opacity: 0.8 }}>
          I AM READY TO HELP SIR
        </span>
        
        <TechCurve />
        
        <span className="tech-text" style={{ fontSize: '4vw', fontStyle: 'italic', color: '#00ffff' }}>
          TELL ME WHAT YOU WANT TO BUILD
        </span>

        <div style={{ width: '10vw' }}></div>

        {/* The Globe at the end */}
        <div 
            className="globe-interactive"
            onClick={activateJarvis}
            style={{
                width: '30vh', // Responsive height based
                height: '30vh',
                position: 'relative',
                cursor: 'pointer',
                flexShrink: 0,
                filter: 'drop-shadow(0 0 20px cyan)'
            }}
            onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.1 })}
            onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1 })}
        >
            <img 
                src={hologramGlobe} 
                alt="Holographic Globe" 
                style={{ width: '100%', height: '100%', objectFit: 'contain' }} 
            />
             {/* Pulse Ring when active */}
             {voiceActive && (
                <div style={{
                    position: 'absolute',
                    top: '-10%',
                    left: '-10%',
                    width: '120%',
                    height: '120%',
                    borderRadius: '50%',
                    border: '2px solid cyan',
                    animation: 'pulse 1s infinite'
                }} />
            )}
        </div>
      </div>
      
       <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
