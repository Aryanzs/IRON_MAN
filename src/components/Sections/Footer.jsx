import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'

export const Footer = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width, height, stars = []

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight * 0.5 // Half screen footer
      canvas.width = width
      canvas.height = height
      initStars()
    }

    const initStars = () => {
      stars = []
      for (let i = 0; i < 200; i++) {
        stars.push({
          x: Math.random() * width - width/2,
          y: Math.random() * height - height/2,
          z: Math.random() * width
        })
      }
    }

    const draw = () => {
      ctx.fillStyle = '#0a0a0a'
      ctx.fillRect(0, 0, width, height)
      ctx.fillStyle = '#00ffff'

      const cx = width / 2
      const cy = height / 2

      stars.forEach(star => {
        // Move star closer
        star.z -= 10
        if (star.z <= 0) {
          star.x = Math.random() * width - width/2
          star.y = Math.random() * height - height/2
          star.z = width
        }

        // Project 3D to 2D
        const x = (star.x / star.z) * width + cx
        const y = (star.y / star.z) * height + cy
        const size = (1 - star.z / width) * 3

        if (x >= 0 && x <= width && y >= 0 && y <= height) {
          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fill()
        }
        
        // Draw trail
        ctx.strokeStyle = 'rgba(0, 255, 255, 0.2)'
        ctx.beginPath()
        ctx.moveTo(x, y)
        // Trail logic simplified for effect
        const oldX = (star.x / (star.z + 50)) * width + cx
        const oldY = (star.y / (star.z + 50)) * height + cy
        ctx.lineTo(oldX, oldY)
        ctx.stroke()
      })

      requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)
    
    return () => window.removeEventListener('resize', resize)
  }, [])

  return (
    <section style={{ position: 'relative', height: '50vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', top: 0, left: 0, zIndex: -1 }} />
      
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem', zIndex: 1 }}>READY TO DEPLOY?</h2>
      
      <button 
        style={{
          background: 'rgba(0, 255, 255, 0.1)',
          border: '1px solid cyan',
          color: 'cyan',
          padding: '1rem 3rem',
          fontSize: '1.2rem',
          fontFamily: 'Syncopate',
          letterSpacing: '3px',
          cursor: 'none',
          boxShadow: '0 0 20px rgba(0, 255, 255, 0.2)'
        }}
        onMouseEnter={(e) => gsap.to(e.target, { background: 'cyan', color: '#000', duration: 0.3 })}
        onMouseLeave={(e) => gsap.to(e.target, { background: 'rgba(0, 255, 255, 0.1)', color: 'cyan', duration: 0.3 })}
      >
        INITIATE PROTOCOL
      </button>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem' }}>
        {['GITHUB', 'LINKEDIN', 'EMAIL'].map(link => (
          <a key={link} href="#" className="tech-text" style={{ color: '#fff', textDecoration: 'none', opacity: 0.7 }}>
            {link}
          </a>
        ))}
      </div>
    </section>
  )
}
