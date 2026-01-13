import { ReactLenis } from 'lenis/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CustomCursor } from './components/UI/CustomCursor'
import { Reactor } from './components/Sections/Reactor'
import { Suit } from './components/Sections/Suit'
import { SystemStatus } from './components/Sections/SystemStatus'
import { Footer } from './components/Sections/Footer'
import { SuitInspection } from './components/Sections/SuitInspection'

gsap.registerPlugin(ScrollTrigger)

function AppLayoutBasic() {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <div className="stark-app min-h-screen bg-[#0a0a0a] text-white selection:bg-cyan-500/30 selection:text-cyan-100">
        <CustomCursor />
        
        <main>
          <Reactor />
          <Suit/>
          <SuitInspection/>
          <SystemStatus />
          <Footer />
        </main>
      </div>
    </ReactLenis>
  )
}

export default AppLayoutBasic
