import { useEffect, useRef, useState } from 'react'

const codeSnippet = `
const NexusCard = () => {
  return (
    <Card variant="cyber" className="p-4">
      <Avatar glow="true" />
      <Skeleton w="full" />
      <Button>EXECUTE</Button>
    </Card>
  );
}`

export default function VibeCodingLab() {
  const [displayedCode, setDisplayedCode] = useState('')
  const startedRef = useRef(false)
  const previewCardRef = useRef(null)
  const previewAvatarRef = useRef(null)
  const previewLine1Ref = useRef(null)
  const previewLine2Ref = useRef(null)
  const previewBtnRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            let charIndex = 0

            function typeNext() {
              if (charIndex >= codeSnippet.length) return

              const nextChar = codeSnippet[charIndex]
              setDisplayedCode((prev) => prev + nextChar)
              charIndex += 1

              const card = previewCardRef.current
              const avatar = previewAvatarRef.current
              const line1 = previewLine1Ref.current
              const line2 = previewLine2Ref.current
              const btn = previewBtnRef.current

              if (charIndex === 50 && card) {
                card.className =
                  'relative z-10 w-full max-w-[200px] p-5 rounded-xl border border-accent/50 bg-black/80 shadow-[0_0_30px_-10px_rgba(245,158,11,0.3)] transition-all duration-500'
              }
              if (charIndex === 80 && avatar) {
                avatar.className = 'w-10 h-10 rounded-full mb-3 bg-gradient-to-tr from-accent to-secondary animate-pulse'
              }
              if (charIndex === 100 && line1 && line2) {
                line1.className = 'h-2 w-2/3 rounded mb-2 bg-white/20'
                line2.className = 'h-2 w-1/2 rounded bg-white/10'
              }
              if (charIndex > 130 && btn) {
                btn.classList.remove('opacity-0', 'translate-y-4')
                btn.className =
                  'mt-4 h-8 w-full rounded flex items-center justify-center text-[10px] font-bold tracking-widest bg-accent text-bg shadow-[0_0_10px_rgba(245,158,11,0.5)]'
              }

              const delay = 30 + Math.random() * 20
              setTimeout(typeNext, delay)
            }

            typeNext()
          }
        })
      },
      { threshold: 0.2 }
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="vibe_coding_lab" ref={sectionRef} className="py-24 px-6 md:px-12 bg-bg relative overflow-hidden border-y border-white/5">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-accent/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <div className="flex items-center gap-2 mb-4">
            <iconify-icon icon="lucide:terminal" className="text-accent" width="20" />
            <span className="font-mono text-xs text-accent">STUDIO_v1</span>
          </div>
          <h2 className="font-display font-semibold text-3xl md:text-5xl tracking-tight mb-6 leading-tight">
            THE STUDIO: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">
              SHIP FASTER.
            </span>
          </h2>
          <p className="text-sm text-textMuted font-light mb-8 max-w-md leading-relaxed">
            Describe the look and feel you want; our AI assembles responsive UI in real time.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <div className="px-4 py-2 rounded-full border border-border bg-white/5 text-xs text-textMuted flex items-center gap-2">
              <iconify-icon icon="lucide:check-circle" className="text-accent" />
              Plain-English Commands
            </div>
            <div className="px-4 py-2 rounded-full border border-border bg-white/5 text-xs text-textMuted flex items-center gap-2">
              <iconify-icon icon="lucide:check-circle" className="text-accent" />
              Live Preview
            </div>
          </div>

          <a
            href="#contact_section"
            className="text-sm font-medium text-white border-b border-accent/50 pb-1 hover:text-accent hover:border-accent transition-all inline-block"
          >
            Join the waitlist
          </a>
        </div>

        <div className="order-1 lg:order-2">
          <div className="rounded-xl overflow-hidden border border-border bg-[#0a0a0a] shadow-2xl shadow-accent/5 relative">
            <div className="flex items-center px-4 py-3 border-b border-white/10 bg-white/5 justify-between">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
              </div>
              <span className="text-[10px] font-mono text-textMuted opacity-50">studio.tsx</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 h-[400px]">
              <div className="p-6 font-mono text-[10px] md:text-xs text-textMuted overflow-hidden relative border-r border-white/5 bg-[#050505]">
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#050505]" />
                <div className="text-secondary/50 mb-2">// Parsing style input...</div>
                <div id="typewriter-code" className="whitespace-pre-wrap text-green-400/90 leading-relaxed">
                  {displayedCode}
                </div>
                <span className="animate-pulse w-2 h-4 bg-accent inline-block align-middle ml-1" />
              </div>

              <div className="p-6 bg-white/5 flex flex-col items-center justify-center relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-50"
                  style={{
                    backgroundImage: 'radial-gradient(#ffffff05 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                  }}
                />
                <div
                  id="preview-card"
                  ref={previewCardRef}
                  className="relative z-10 w-full max-w-[200px] p-5 rounded-xl border transition-all duration-700"
                >
                  <div
                    id="preview-avatar"
                    ref={previewAvatarRef}
                    className="w-10 h-10 rounded-full mb-3 transition-all duration-700"
                  />
                  <div
                    id="preview-line1"
                    ref={previewLine1Ref}
                    className="h-2 w-2/3 rounded mb-2 transition-all duration-700"
                  />
                  <div
                    id="preview-line2"
                    ref={previewLine2Ref}
                    className="h-2 w-1/2 rounded transition-all duration-700"
                  />
                  <div
                    id="preview-btn"
                    ref={previewBtnRef}
                    className="mt-4 h-8 w-full rounded flex items-center justify-center text-[10px] font-bold tracking-widest transition-all duration-700 opacity-0 transform translate-y-4"
                  >
                    EXECUTE
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
