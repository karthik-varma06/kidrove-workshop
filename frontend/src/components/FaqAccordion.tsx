import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "../data/workshop";

export function FaqAccordion() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
          FAQ
        </div>
        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Common questions
        </h2>
        <p className="mt-3 text-base leading-7 text-slate-300 sm:text-lg">
          A simple accordion keeps the page tidy while answering the most common doubts.
        </p>
      </div>

      <div className="mt-12 space-y-4">
        {faqs.map((item, index) => {
          const open = openFaq === index;
          return (
            <div key={item.q} className="rounded-3xl border border-white/10 bg-white/5">
              <button
                onClick={() => setOpenFaq(open ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-medium text-white">{item.q}</span>
                <ChevronDown className={`h-5 w-5 text-slate-300 transition ${open ? "rotate-180" : ""}`} />
              </button>
              {open && (
                <div className="px-6 pb-5 text-sm leading-7 text-slate-300">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
