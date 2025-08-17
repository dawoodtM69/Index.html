import { motion } from 'framer-motion'

export default function Header() {
  return (
    <header className="pt-10 md:pt-14">
      <div className="container mx-auto">
        <div className="relative">
          <div className="pointer-events-none absolute -inset-x-6 -top-10 h-32 bg-gradient-to-b from-indigo-500/20 blur-3xl" />
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight"
          >
            Hi, I’m <span className="text-indigo-400">Your Name</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 md:mt-4 text-neutral-300 max-w-2xl"
          >
            Creative developer specializing in real‑time 3D, delightful motion, and high‑performance web apps.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 flex flex-wrap gap-3"
          >
            <a href="#work" className="inline-flex items-center justify-center rounded-md bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 transition shadow-sm">View Work</a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-md border border-white/20 hover:border-white/40 text-white px-4 py-2 transition">Contact Me</a>
          </motion.div>
        </div>
      </div>
    </header>
  )
}