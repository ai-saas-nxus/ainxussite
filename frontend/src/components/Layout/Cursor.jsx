import { useEffect } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  useEffect(() => {
    const cursorRing = document.getElementById('cursor-ring')
    const cursorDot = document.getElementById('cursor-dot')

    const handleMouseMove = (e) => {
      if (!cursorRing) return
      gsap.to(cursorRing, { x: e.clientX, y: e.clientY, duration: 0.2 })
      gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0.05 })
    }

    const handleLinkEnter = () => {
      gsap.to(cursorRing, { scale: 1.5, borderColor: '#d97706', duration: 0.2 })
      gsap.to(cursorDot, { backgroundColor: '#d97706', duration: 0.2 })
    }
    const handleLinkLeave = () => {
      gsap.to(cursorRing, { scale: 1, borderColor: 'rgba(245, 158, 11, 0.5)', duration: 0.2 })
      gsap.to(cursorDot, { backgroundColor: '#f59e0b', duration: 0.2 })
    }

    document.body.classList.add('cursor-custom')
    window.addEventListener('mousemove', handleMouseMove)

    const links = document.querySelectorAll('a, button, input, textarea, select')
    links.forEach((link) => {
      link.addEventListener('mouseenter', handleLinkEnter)
      link.addEventListener('mouseleave', handleLinkLeave)
    })

    return () => {
      document.body.classList.remove('cursor-custom')
      window.removeEventListener('mousemove', handleMouseMove)
      document.querySelectorAll('a, button, input, textarea, select').forEach((link) => {
        link.removeEventListener('mouseenter', handleLinkEnter)
        link.removeEventListener('mouseleave', handleLinkLeave)
      })
    }
  }, [])

  return (
    <>
      <div
        id="cursor-ring"
        className="hidden md:block fixed w-8 h-8 rounded-full border border-accent/50 pointer-events-none z-[60] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
        aria-hidden
      />
      <div
        id="cursor-dot"
        className="hidden md:block fixed w-1 h-1 rounded-full bg-accent pointer-events-none z-[60] -translate-x-1/2 -translate-y-1/2"
        aria-hidden
      />
    </>
  )
}
