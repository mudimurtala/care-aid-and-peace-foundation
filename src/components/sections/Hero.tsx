import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import heroImage from '../../assets/images/hero-community.jpg'

function Hero() {
  return (
    <div className="relative min-h-screen overflow-hidden flex flex-col justify-end px-6 md:px-16 pb-20 text-paper">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      {/* dark overlay, gradient from bottom (darkest, where the text sits) to top (lighter) */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-deep via-ink-deep/70 to-teal-night/40" />

      {/* subtle brand color wash to tie the photo into your palette rather than sitting on top of it unrelated */}
      <div className="absolute inset-0 bg-teal-night/20 mix-blend-multiply" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl"
      >
        <div className="flex items-center gap-3 text-apricot text-sm tracking-widest uppercase mb-6">
          <span className="w-7 h-px bg-apricot" />
          Working across Nigerian communities
        </div>
        <h1 className="font-display font-semibold text-4xl md:text-6xl leading-tight">
          Peace begins <span className="text-apricot">with care.</span>
        </h1>
        <p className="mt-6 max-w-lg text-paper/85 text-lg leading-relaxed">
          We work alongside communities to expand access to clean water, education, and conflict resolution, so the next generation inherits stability instead of scarcity.
        </p>
        <div className="mt-10 flex items-center gap-6">
          <Link
            to="/projects"
            className="bg-rust text-paper font-semibold px-6 py-3 rounded-sm hover:bg-teal-deep transition-colors"
          >
            See our programs →
          </Link>
          <Link
            to="/donate"
            className="text-paper/80 border-b border-paper/30 pb-0.5 text-sm hover:text-apricot hover:border-apricot transition-colors"
          >
            Give today
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default Hero
