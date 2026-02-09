export default function Navbar() {
  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex fixed top-6 left-1/2 -translate-x-1/2 z-50 glass rounded-full px-8 py-3 items-center gap-8 shadow-2xl shadow-accent/5">
        <a href="#hero_section" className="text-xs font-medium text-textMuted hover:text-accent transition-colors tracking-wide">
          HOME
        </a>
        <a href="#services_section" className="text-xs font-medium text-textMuted hover:text-accent transition-colors tracking-wide">
          WORK
        </a>
        <div className="w-px h-3 bg-border" />
        <a href="#vibe_coding_lab" className="text-xs font-medium text-textMuted hover:text-accent transition-colors tracking-wide">
          STUDIO
        </a>
        <a
          href="#contact_section"
          className="text-xs font-medium px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-textMain hover:bg-accent hover:text-bg hover:border-accent transition-all duration-300"
        >
          CONTACT
        </a>
      </nav>

      {/* Mobile Dock Navigation */}
      <nav className="md:hidden fixed bottom-6 left-6 right-6 z-50 glass rounded-2xl p-4 flex justify-between items-center shadow-2xl">
        <a href="#hero_section" className="flex flex-col items-center gap-1 text-textMuted hover:text-accent transition-colors">
          <iconify-icon icon="lucide:home" width="20" strokeWidth="1.5" />
          <span className="text-[10px]">Home</span>
        </a>
        <a href="#services_section" className="flex flex-col items-center gap-1 text-textMuted hover:text-accent transition-colors">
          <iconify-icon icon="lucide:cpu" width="20" strokeWidth="1.5" />
          <span className="text-[10px]">Work</span>
        </a>
        <a href="#vibe_coding_lab" className="flex flex-col items-center gap-1 text-textMuted hover:text-accent transition-colors">
          <iconify-icon icon="lucide:code-2" width="20" strokeWidth="1.5" />
          <span className="text-[10px]">Studio</span>
        </a>
        <a href="#contact_section" className="flex flex-col items-center gap-1 text-textMuted hover:text-accent transition-colors">
          <iconify-icon icon="lucide:mail" width="20" strokeWidth="1.5" />
          <span className="text-[10px]">Contact</span>
        </a>
      </nav>
    </>
  )
}
