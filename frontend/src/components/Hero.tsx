import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, ExternalLink, Star } from "lucide-react";
import { trustPills, workshopDetails } from "../data/workshop";
import { useCountdown } from "../hooks/useCountdown";

const workshopDate = new Date("2026-07-15T09:00:00+05:30");

export function Hero({ onEnroll }: { onEnroll: () => void }) {
  const countdown = useCountdown(workshopDate);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(91,91,247,0.32),_transparent_24%),radial-gradient(circle_at_top_right,_rgba(34,211,238,0.18),_transparent_22%),radial-gradient(circle_at_center,_rgba(168,85,247,0.14),_transparent_35%)]" />
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-cyan-200">
            <Star className="h-4 w-4" />
            AI & Robotics Summer Workshop
          </div>

          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Build curiosity, creativity, and confidence with AI and robotics.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            A lively 4-week online workshop for young learners aged 8–14. Kids explore AI concepts,
            robotics basics, sensors, and fun hands-on projects in a safe and engaging format.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={onEnroll}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5"
            >
              Enroll Now
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Explore Workshop
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { value: "4 Weeks", label: "learning journey" },
              { value: "Live Online", label: "interactive classes" },
              { value: "Hands-on", label: "projects & activities" },
              { value: "Beginner Friendly", label: "no prior coding needed" }
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <div className="text-lg font-semibold text-white">{s.value}</div>
                <div className="mt-1 text-sm text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {trustPills.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200"
              >
                <Icon className="h-4 w-4 text-cyan-300" />
                {text}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative z-10"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-indigo-950/30 backdrop-blur-xl">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />
            <div className="absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-slate-400">Workshop starts in</div>
                  <div className="mt-2 text-3xl font-semibold text-white">
                    {countdown.days}d {countdown.hours}h {countdown.minutes}m {countdown.seconds}s
                  </div>
                </div>
                <div className="rounded-2xl bg-white/5 p-3">
                  <CalendarDays className="h-6 w-6 text-cyan-300" />
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {workshopDetails.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:bg-white/8">
                      <div className="flex items-center gap-3">
                        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-cyan-400/20">
                          <Icon className="h-5 w-5 text-cyan-200" />
                        </div>
                        <div>
                          <div className="text-sm text-slate-400">{item.label}</div>
                          <div className="text-base font-semibold text-white">{item.value}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
                <div className="flex items-start gap-3">
                  <Star className="mt-0.5 h-5 w-5 text-cyan-200" />
                  <div>
                    <div className="font-semibold text-white">A polished, kid-friendly learning experience</div>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      Designed with clean visuals, clear progression, and engaging activities that feel real,
                      premium, and easy to explore.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
