import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6"
        >
          <h2 className="text-2xl font-bold">About Me</h2>
          <p className="mt-2 text-neutral-300">
            I build interactive, high‑fidelity experiences that balance aesthetics with performance. I love
            turning complex ideas into intuitive visuals and shipping polished products.
          </p>
          <ul className="mt-4 grid grid-cols-3 gap-4 text-center">
            <li>
              <div className="text-2xl font-bold">6+</div>
              <div className="text-neutral-400 text-sm">Years Exp</div>
            </li>
            <li>
              <div className="text-2xl font-bold">25+</div>
              <div className="text-neutral-400 text-sm">Projects</div>
            </li>
            <li>
              <div className="text-2xl font-bold">98%</div>
              <div className="text-neutral-400 text-sm">Client Happy</div>
            </li>
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4"
        >
          <div className="h-24 rounded-xl bg-gradient-to-r from-indigo-500/20 to-white/5 border border-white/10" />
          <div className="h-24 rounded-xl bg-gradient-to-r from-indigo-500/10 to-white/5 border border-white/10" />
          <div className="h-24 rounded-xl bg-gradient-to-r from-indigo-500/20 to-white/5 border border-white/10" />
        </motion.div>
      </div>
    </section>
  )
}