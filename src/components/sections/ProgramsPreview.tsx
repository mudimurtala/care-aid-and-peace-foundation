import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { programs } from '../../data/programs'
import RevealOnScroll from '../ui/RevealOnScroll'
import { staggerContainer, fadeUp } from '../../lib/motion'

function ProgramsPreview() {
  return (
    <section className="bg-paper">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-ink/10 pb-8 mb-14">
          <div>
            <p className="text-teal text-sm tracking-widest uppercase mb-3">Programs</p>
            <h2 className="font-display text-3xl md:text-4xl text-ink max-w-lg">
              Three ways we show up.
            </h2>
          </div>
          <Link
            to="/projects"
            className="text-ink/70 text-sm border-b border-ink/20 pb-0.5 hover:text-rust hover:border-rust transition-colors w-fit"
          >
            See all projects →
          </Link>
        </RevealOnScroll>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid gap-6 md:grid-cols-3"
        >
          {programs.map((program) => (
            <motion.div
              key={program.id}
              variants={fadeUp}
              className="bg-paper-dim p-8 border-l-2 border-transparent hover:border-rust transition-colors duration-300"
            >
              <h3 className="font-display text-xl text-ink mb-3">{program.title}</h3>
              <p className="text-ink/65 text-sm leading-relaxed">{program.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ProgramsPreview
