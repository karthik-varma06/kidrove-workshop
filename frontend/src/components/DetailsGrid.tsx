import { motion } from "framer-motion";
import { workshopDetails } from "../data/workshop";

export function DetailsGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
          Workshop details
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Everything parents need at a glance
        </h2>
        <p className="mt-3 text-base leading-7 text-slate-300 sm:text-lg">
          A clear, easy-to-scan layout that keeps the most important workshop information front and center.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {workshopDetails.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-cyan-400/20"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-cyan-400/20">
                <Icon className="h-5 w-5 text-cyan-200" />
              </div>
              <div className="text-sm text-slate-400">{item.label}</div>
              <div className="mt-2 text-xl font-semibold text-white">{item.value}</div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
