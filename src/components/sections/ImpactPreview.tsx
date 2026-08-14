import { motion } from 'framer-motion'
import { impactStats } from '../../data/impactStats'
import StatCard from '../ui/StatCard'
import RevealOnScroll from '../ui/RevealOnScroll'
import { staggerContainer, fadeUp } from '../../lib/motion'

function ImpactPreview() {
  return (
    <section className="bg-paper-dim">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-ink/10 pb-8 mb-14">
          <div>
            <p className="text-sage text-sm tracking-widest uppercase mb-3">Impact</p>
            <h2 className="font-display text-3xl md:text-4xl text-ink max-w-lg">
              Measured by lives, not press releases.
            </h2>
          </div>
          <p className="text-ink/60 text-sm max-w-xs">
            These figures update as our programs grow across communities.
          </p>
        </RevealOnScroll>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid gap-px bg-ink/10 border border-ink/10 md:grid-cols-3"
        >
          {impactStats.map((stat) => (
            <motion.div key={stat.id} variants={fadeUp}>
              <StatCard stat={stat} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ImpactPreview
