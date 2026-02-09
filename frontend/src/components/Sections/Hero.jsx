export default function Hero() {
  return (
    <section id="hero_section" className="h-screen w-full flex flex-col items-center justify-center relative px-6">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-bg via-transparent to-bg pointer-events-none" />

      <div className="text-center relative z-10 max-w-4xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/20 bg-accent/5 backdrop-blur-sm mb-6 animate-[fadeIn_1s_ease-out]">
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-[10px] font-mono text-accent uppercase tracking-widest">
            Nexus Core v2.0 // Live
          </span>
        </div>

        <h1 className="font-display font-semibold text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.1] mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/40">
          BUILDING THE <br />
          <span className="text-glow">NEXT WAVE OF AI</span>
        </h1>

        <p className="font-sans text-sm md:text-base text-textMuted max-w-lg mx-auto leading-relaxed mb-10 font-light">
          Smart agents, apps, and platforms. <br />
          Built on adaptive AI and rapid prototyping.
        </p>

        <a
          href="#contact_section"
          className="group relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-mono text-xs tracking-widest text-bg bg-accent rounded-full transition-all duration-300 hover:w-56 hover:shadow-[0_0_40px_-10px_rgba(245,158,11,0.5)]"
        >
          <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-64 group-hover:h-56 opacity-10" />
          <span className="relative flex items-center gap-2 font-semibold">
            GET STARTED
            <iconify-icon icon="lucide:arrow-right" width="14" />
          </span>
        </a>
      </div>
    </section>
  )
}
