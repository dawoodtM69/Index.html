import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Let’s build something great</h2>
            <p className="text-neutral-400 mt-2">Available for full‑time roles and select collaborations.</p>
            <div className="mt-6 flex gap-3">
              <a href="mailto:you@example.com" className="inline-flex items-center justify-center rounded-md bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 transition shadow-sm">Email Me</a>
              <a href="/resume.pdf" className="inline-flex items-center justify-center rounded-md border border-white/20 hover:border-white/40 text-white px-4 py-2 transition">View Resume</a>
            </div>
          </div>
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 grid gap-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <input className="bg-white/5 border border-white/10 rounded-md px-3 py-2" placeholder="Name" />
            <input className="bg-white/5 border border-white/10 rounded-md px-3 py-2" placeholder="Email" type="email" />
            <textarea className="bg-white/5 border border-white/10 rounded-md px-3 py-2" placeholder="Tell me about your project" rows={5} />
            <button className="btn-primary justify-self-start">Send Message</button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}