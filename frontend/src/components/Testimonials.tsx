import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "../data/workshop";

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
          Testimonials
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          A human, trustworthy feel
        </h2>
        <p className="mt-3 text-base leading-7 text-slate-300 sm:text-lg">
          This section adds realism and helps the page feel like a living workshop product.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 transition hover:-translate-y-1 hover:border-cyan-400/20"
          >
            <div className="flex items-center gap-1 text-amber-300">
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-200">“{item.quote}”</p>
            <div className="mt-5 text-sm font-semibold text-white">{item.name}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
