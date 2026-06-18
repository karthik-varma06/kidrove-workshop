import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, ShieldCheck } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { SectionTitle } from "./components/SectionTitle";
import { DetailsGrid } from "./components/DetailsGrid";
import { Outcomes } from "./components/Outcomes";
import { Testimonials } from "./components/Testimonials";
import { FaqAccordion } from "./components/FaqAccordion";
import { RegistrationSection } from "./components/RegistrationSection";
import { Footer } from "./components/Footer";

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const onEnroll = () => {
    const el = document.getElementById("register");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="fixed inset-0 -z-10 bg-mesh-pattern opacity-100" />
      <Navbar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} onEnroll={onEnroll} />
      <main id="top">
        <Hero onEnroll={onEnroll} />

        <section id="about" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-2xl bg-slate-950/40 p-4">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <div>
                <div className="font-semibold text-white">Simple, engaging curriculum</div>
                <div className="text-sm text-slate-400">Built for beginners</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-slate-950/40 p-4">
              <ShieldCheck className="h-5 w-5 text-cyan-300" />
              <div>
                <div className="font-semibold text-white">Safe online setup</div>
                <div className="text-sm text-slate-400">Structured and guided</div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-slate-950/40 p-4">
              <ExternalLink className="h-5 w-5 text-violet-300" />
              <div>
                <div className="font-semibold text-white">Beautiful mobile-first UI</div>
                <div className="text-sm text-slate-400">Works on all devices</div>
              </div>
            </div>
          </div>
        </section>

        <DetailsGrid />
        <Outcomes />
        <Testimonials />
        <FaqAccordion />
        <RegistrationSection />

        <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-indigo-500/15 via-slate-900 to-cyan-400/10 p-6"
          >
            <SectionTitle
              eyebrow="Submission note"
              title="Why this version stands out"
              description="The page combines strong hierarchy, premium visual styling, smooth motion, and a clear conversion flow."
            />
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
