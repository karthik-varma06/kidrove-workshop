import { ArrowRight, Menu, Rocket, X } from "lucide-react";

export function Navbar({
  mobileOpen,
  setMobileOpen,
  onEnroll
}: {
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
  onEnroll: () => void;
}) {
  const items = ["About", "Outcomes", "FAQ", "Register"];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 font-semibold text-white">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 shadow-glow">
            <Rocket className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="text-lg leading-none">Kidrove</div>
            <div className="text-xs text-slate-400">Kids learning experiences</div>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {items.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {item}
            </a>
          ))}
        </nav>

        <button
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>

        <button
          onClick={onEnroll}
          className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:translate-y-[-1px] md:inline-flex"
        >
          Enroll Now
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-3 pt-3">
            {items.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-xl bg-white/5 px-4 py-3 text-sm font-medium text-slate-200"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </a>
            ))}
            <button
              onClick={onEnroll}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-3 text-sm font-semibold text-white"
            >
              Enroll Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
