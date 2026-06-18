import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { enquirySchema, type EnquiryFormValues } from "../lib/schema";
import { submitEnquiry } from "../lib/api";

export function RegistrationSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", email: "", phone: "" }
  });

  const onSubmit = async (data: EnquiryFormValues) => {
    try {
      await submitEnquiry(data);
      toast.success("Registration submitted successfully!");
      reset();
    } catch (error: any) {
      const message =
        error?.response?.data?.message || "Something went wrong. Please try again.";
      toast.error(message);
    }
  };

  return (
    <section id="register" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-indigo-500/20 via-slate-900 to-cyan-400/10 p-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
            <Mail className="h-4 w-4 text-cyan-300" />
            Registration
          </div>
          <h3 className="mt-4 text-3xl font-semibold text-white">Reserve a seat for your child</h3>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Fill in the form and send a clean enquiry to the backend. The UI includes client-side validation,
            loading states, and success feedback.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Fast response workflow",
              "Validated form inputs",
              "Optional MongoDB storage",
              "Professional success messaging"
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                {item}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/50 p-4 text-sm text-slate-300">
            <div className="font-semibold text-white">Submission deadline</div>
            <div className="mt-1">20 June 2026</div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-2xl shadow-black/20"
        >
          <div className="grid gap-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">Name</label>
              <input
                {...register("name")}
                placeholder="Enter your name"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
              />
              {errors.name && <p className="mt-2 text-sm text-rose-400">{errors.name.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">Email</label>
              <input
                {...register("email")}
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
              />
              {errors.email && <p className="mt-2 text-sm text-rose-400">{errors.email.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-200">Phone Number</label>
              <div className="relative">
                <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  {...register("phone")}
                  placeholder="Enter your phone number"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 py-3 pl-10 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
                />
              </div>
              {errors.phone && <p className="mt-2 text-sm text-rose-400">{errors.phone.message}</p>}
            </div>

            <button
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 px-5 py-3.5 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit Enquiry
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
