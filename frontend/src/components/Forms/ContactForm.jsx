import { useState } from 'react'

export default function ContactForm() {
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setShowSuccessModal(true)
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="group">
          <label className="block text-[10px] font-mono text-textMuted mb-1 ml-1 group-focus-within:text-accent transition-colors">
            NAME
          </label>
          <input
            type="text"
            placeholder="Your name"
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-textMain placeholder-textMuted/30 focus:outline-none focus:border-accent focus:bg-accent/5 transition-all"
          />
        </div>
        <div className="group">
          <label className="block text-[10px] font-mono text-textMuted mb-1 ml-1 group-focus-within:text-accent transition-colors">
            EMAIL
          </label>
          <input
            type="email"
            placeholder="you@company.com"
            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-textMain placeholder-textMuted/30 focus:outline-none focus:border-accent focus:bg-accent/5 transition-all"
          />
        </div>
      </div>

      <div className="group">
        <label className="block text-[10px] font-mono text-textMuted mb-1 ml-1 group-focus-within:text-accent transition-colors">
          SERVICE
        </label>
        <div className="relative">
          <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-textMain appearance-none focus:outline-none focus:border-accent focus:bg-accent/5 transition-all">
            <option className="bg-bg text-textMuted">Voice AI</option>
            <option className="bg-bg text-textMuted">Agent Networks</option>
            <option className="bg-bg text-textMuted">Web & Mobile</option>
            <option className="bg-bg text-textMuted">Studio / Rapid UI</option>
          </select>
          <iconify-icon
            icon="lucide:chevron-down"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none"
            width="16"
          />
        </div>
      </div>

      <div className="group">
        <label className="block text-[10px] font-mono text-textMuted mb-1 ml-1 group-focus-within:text-accent transition-colors">
          MESSAGE
        </label>
        <textarea
          rows={4}
          placeholder="What are you looking to build?"
          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-textMain placeholder-textMuted/30 focus:outline-none focus:border-accent focus:bg-accent/5 transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full group relative overflow-hidden rounded-lg bg-white/10 hover:bg-accent border border-white/10 hover:border-accent px-4 py-4 transition-all duration-300"
      >
        <div className="relative z-10 flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-white group-hover:text-bg">
          SEND MESSAGE
          <iconify-icon icon="lucide:send" width="14" className="group-hover:translate-x-1 transition-transform" />
        </div>
        <div className="absolute inset-0 bg-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>

      {/* Success modal */}
      {showSuccessModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setShowSuccessModal(false)}
        >
          <div
            className="glass rounded-2xl border border-accent/30 p-8 max-w-sm w-full shadow-2xl shadow-accent/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center">
                <iconify-icon icon="lucide:check" className="text-accent" width="28" />
              </div>
            </div>
            <p className="text-sm text-textMain font-light text-center mb-6">
              Message received. We&apos;ll get back to you shortly.
            </p>
            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              className="w-full py-3 rounded-lg bg-accent/20 hover:bg-accent/30 border border-accent/40 text-accent font-mono text-xs uppercase tracking-wider transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </form>
  )
}
