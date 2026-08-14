import { Link } from 'react-router-dom'
import RevealOnScroll from '../ui/RevealOnScroll'

function CtaBanner() {
  return (
    <section className="bg-teal-night text-paper border-b border-apricot/10">
      <RevealOnScroll className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h2 className="font-display text-3xl md:text-4xl leading-tight">
          Help us reach the next community.
        </h2>
        <p className="mt-4 text-paper/70 text-base leading-relaxed">
          Every contribution goes directly toward active programs on the ground.
        </p>
        <Link
          to="/donate"
          className="inline-block mt-8 bg-rust text-paper font-semibold px-7 py-3.5 rounded-sm hover:bg-apricot hover:text-ink transition-colors"
        >
          Support our work →
        </Link>
      </RevealOnScroll>
    </section>
  )
}

export default CtaBanner
