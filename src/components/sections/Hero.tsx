import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const sunY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const lineOffset = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const lineBottom = useTransform(lineOffset, (v) => `calc(30% + ${v}px)`);

  return (
    <div
      ref={ref}
      className="relative min-h-screen overflow-hidden flex flex-col justify-end px-6 md:px-16 pb-20 text-paper bg-gradient-to-b from-[#031619] via-teal-night to-[#0A3A42]"
    >
      <div className="absolute inset-0 pointer-events-none">
        {/* grain texture overlay, this single layer is what kills the "AI plastic" look */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.06] mix-blend-overlay">
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.85"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>

        {/* sun, blended into the background rather than sitting on top of it */}
        <motion.div
          style={{ y: sunY }}
          className="absolute left-1/2 -translate-x-1/2 bottom-[-160px] h-[420px] w-[420px] rounded-full blur-2xl mix-blend-screen opacity-40"
        >
          <div className="h-full w-full rounded-full bg-[radial-gradient(circle,#FFBF73_0%,#BE632D_50%,transparent_72%)]" />
        </motion.div>
        <motion.div
          style={{ y: sunY }}
          className="absolute left-1/2 -translate-x-1/2 bottom-[-100px] h-[260px] w-[260px] rounded-full mix-blend-screen opacity-70"
        >
          <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_38%_32%,#FFDCA8_0%,#FFBF73_35%,#BE632D_75%,transparent_100%)]" />
        </motion.div>

        {/* horizon, now a soft atmospheric haze band instead of a hard line */}
        <motion.div
          style={{ bottom: lineBottom }}
          className="absolute left-0 right-0 h-24 -translate-y-1/2 bg-gradient-to-r from-transparent via-apricot/10 to-transparent blur-2xl mix-blend-screen"
        />
      </div>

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
        <p className="mt-6 max-w-lg text-paper/80 text-lg leading-relaxed">
          We work alongside communities to expand access to clean water,
          education, and conflict resolution, so the next generation inherits
          stability instead of scarcity.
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
  );
}

export default Hero;
