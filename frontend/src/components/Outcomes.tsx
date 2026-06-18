import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import { outcomes } from "../data/workshop";

export function Outcomes() {
return ( <section
   id="outcomes"
   className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
 > <div className="mx-auto max-w-3xl text-center"> <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
Learning Outcomes </div>

```
    <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
      What learners will take away
    </h2>

    <p className="mt-3 text-base leading-7 text-slate-300 sm:text-lg">
      A useful mix of STEM knowledge, creativity, and confidence-building
      milestones.
    </p>
  </div>

  <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {outcomes.map((item) => (
          <div
            key={item}
            className="group flex gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-950/70"
          >
            <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-400/15">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            </div>

            <p className="text-sm leading-6 text-slate-200">{item}</p>
          </div>
        ))}
      </div>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5 }}
      className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-indigo-500/20 via-slate-900 to-cyan-400/10 p-6 shadow-glow"
    >
      <div className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
        Why this workshop stands out
      </div>

      <h3 className="mt-4 text-2xl font-semibold text-white">
        Designed to feel premium and real
      </h3>

      <p className="mt-4 text-sm leading-7 text-slate-300">
        The layout uses soft gradients, modern spacing, clear typography,
        and subtle motion to create a polished experience that feels
        production-ready instead of generic.
      </p>

      <div className="mt-6 space-y-3">
        {[
          "Clean card-based structure",
          "Natural visual hierarchy",
          "Responsive spacing and typography",
          "Fast-loading, dependency-light UI",
          "Useful animations without clutter"
        ].map((point) => (
          <div
            key={point}
            className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 text-sm text-slate-200 transition-all duration-300 hover:bg-white/10 hover:translate-x-1"
          >
            <Sparkles className="h-4 w-4 text-cyan-300" />
            {point}
          </div>
        ))}
      </div>
    </motion.div>
  </div>
</section>

);
}
