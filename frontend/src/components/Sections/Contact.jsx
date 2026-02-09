import ContactForm from '../Forms/ContactForm'

export default function Contact() {
  return (
    <section id="contact_section" className="py-32 px-6 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/5 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="font-display font-semibold text-3xl md:text-5xl tracking-tight mb-4">
            START A PROJECT
          </h2>
          <p className="text-sm text-textMuted font-light">Share your goals and we&apos;ll find the right approach.</p>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}
