export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-xs text-textMuted font-light">© 2025 Nexus. Built with care.</div>
        <div className="flex gap-6">
          <a href="#" className="text-textMuted hover:text-white transition-colors" aria-label="LinkedIn">
            <iconify-icon icon="lucide:linkedin" width="16" />
          </a>
          <a href="#" className="text-textMuted hover:text-white transition-colors" aria-label="Twitter">
            <iconify-icon icon="lucide:twitter" width="16" />
          </a>
          <a href="#" className="text-textMuted hover:text-white transition-colors" aria-label="GitHub">
            <iconify-icon icon="lucide:github" width="16" />
          </a>
        </div>
      </div>
    </footer>
  )
}
