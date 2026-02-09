const serviceCards = [
  {
    icon: 'lucide:mic-2',
    title: 'Voice AI',
    description: 'Conversational AI for sales and support. Strong conversion with ',
    highlight: 'sub-200ms response',
    cta: 'See Demo',
    color: 'accent',
  },
  {
    icon: 'lucide:bot',
    title: 'Agent Networks',
    description: 'Orchestrated agents for research, strategy, and complex workflows—configurable and scalable.',
    cta: 'Use Cases',
    color: 'secondary',
  },
  {
    icon: 'lucide:smartphone',
    title: 'Web & Mobile',
    description: 'Fast, scalable web and mobile apps with a focus on UX, built with React Native and modern stacks.',
    cta: 'View Work',
    color: 'tertiary',
  },
  {
    icon: 'lucide:globe-2',
    title: 'Geo-Intelligence',
    description: 'Location-based targeting and predictive analytics powered by global data streams.',
    cta: 'Get Insights',
    color: 'accent',
  },
  {
    icon: 'lucide:zap',
    title: 'Content at Scale',
    description: 'Multimedia content generation at volume using custom-tuned language and vision models.',
    cta: 'Try It',
    color: 'secondary',
  },
  {
    icon: 'lucide:layers',
    title: 'SaaS Build',
    description: 'From idea to launch: we design, build, and ship with reusable modules and clear architecture.',
    cta: 'Talk SaaS',
    color: 'tertiary',
  },
]

import { useState } from 'react'

const borderMap = { accent: 'hover:border-accent/30', secondary: 'hover:border-secondary/30', tertiary: 'hover:border-tertiary/30' }
const gradientMap = {
  accent: 'from-accent/5',
  secondary: 'from-secondary/5',
  tertiary: 'from-tertiary/5',
}
const textMap = { accent: 'text-accent', secondary: 'text-secondary', tertiary: 'text-tertiary' }
const hoverTextMap = { accent: 'group-hover:text-accent', secondary: 'group-hover:text-secondary', tertiary: 'group-hover:text-tertiary' }
const iconColorMap = { accent: 'text-accent', secondary: 'text-secondary', tertiary: 'text-tertiary' }

export default function Services() {
  const [showPlaceholderModal, setShowPlaceholderModal] = useState(false)

  return (
    <section id="services_section" className="py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight mb-2">
              WHAT WE BUILD
            </h2>
            <p className="text-sm text-textMuted font-light">AI-powered products and platforms, built to scale.</p>
          </div>
          <div className="h-px bg-border flex-1 md:ml-8 md:mb-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviceCards.map((card) => (
            <div
              key={card.title}
              className={`group glass p-8 rounded-2xl relative overflow-hidden transition-all duration-500 hover:-translate-y-1 ${borderMap[card.color]}`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${gradientMap[card.color]} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              <div className="relative z-10">
                <div
                  className={`w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 ${iconColorMap[card.color]} group-hover:scale-110 transition-transform duration-300`}
                >
                  <iconify-icon icon={card.icon} width="24" strokeWidth="1.5" />
                </div>
                <h3 className={`font-display font-medium text-xl mb-3 ${hoverTextMap[card.color]} transition-colors`}>
                  {card.title}
                </h3>
                <p className="text-xs text-textMuted leading-relaxed mb-6 font-light">
                  {card.description}
                  {card.highlight && <span className="text-white/80">{card.highlight}</span>}
                </p>
                <button
                  type="button"
                  onClick={() => setShowPlaceholderModal(true)}
                  className={`text-[10px] font-mono text-white/60 ${hoverTextMap[card.color]} flex items-center gap-2 uppercase tracking-wider`}
                >
                  {card.cta}
                  <iconify-icon icon="lucide:arrow-up-right" width="12" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Placeholder modal for demo */}
      {showPlaceholderModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setShowPlaceholderModal(false)}
        >
          <div
            className="glass rounded-2xl border border-accent/30 p-8 max-w-sm w-full shadow-2xl shadow-accent/10"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm text-textMain font-light mb-6">
              On a live site, this would open to a full page.
            </p>
            <button
              type="button"
              onClick={() => setShowPlaceholderModal(false)}
              className="w-full py-3 rounded-lg bg-accent/20 hover:bg-accent/30 border border-accent/40 text-accent font-mono text-xs uppercase tracking-wider transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
