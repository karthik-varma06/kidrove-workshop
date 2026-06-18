import { Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 text-sm text-slate-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <div className="text-base font-semibold text-white">Kidrove Workshop Landing Page</div>
          <p className="mt-1">A clean submission-ready demo for the AI & Robotics Summer Workshop task.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a href="#about" className="transition hover:text-white">About</a>
          <a href="#faq" className="transition hover:text-white">FAQ</a>
          <a href="#register" className="transition hover:text-white">Register</a>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-slate-300">
            <Phone className="h-4 w-4" />
            Free-stack implementation
          </span>
        </div>
      </div>
    </footer>
  );
}
