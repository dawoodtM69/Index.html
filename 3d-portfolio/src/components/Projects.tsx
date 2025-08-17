import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Interactive Product Configurator',
    description: 'Real-time 3D materials, lighting, and performance optimizations.',
    tags: ['Three.js', 'R3F', 'SSR'],
  },
  {
    title: 'Data Visualization Universe',
    description: 'WebGL galaxy to navigate KPIs with spatial metaphors.',
    tags: ['WebGL', 'GPU Instancing', 'UX'],
  },
  {
    title: 'Portfolio Engine',
    description: 'Reusable motion primitives, design system, and scene framework.',
    tags: ['Framer Motion', 'Tailwind', 'Architecture'],
  },
]

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold">Selected Work</h2>
        <p className="text-neutral-400 mt-2">A few projects that highlight my strengths.</p>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6"
            >
              <div className="h-36 rounded-lg bg-gradient-to-br from-indigo-500/20 to-white/5" />
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-1 text-neutral-400">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {p.tags.map(tag => (
                  <span key={tag} className="rounded-md bg-white/5 px-2 py-1 text-xs text-neutral-300 border border-white/10">{tag}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}