"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Status = "idle" | "loading" | "success" | "error";

export default function AuditForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({
    businessName: "",
    email: "",
    area: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");

    const { error } = await supabase().from("waitlist").insert({
      business_name: form.businessName,
      email: form.email,
      area: form.area,
    });

    if (error) {
      setStatus("error");
    } else {
      setStatus("success");
      setForm({ businessName: "", email: "", area: "" });
    }
  }

  return (
    <div className="relative z-[1] mx-auto mb-24 max-w-[1120px] px-8">
      <div
        id="audit"
        className="relative overflow-hidden rounded-[10px] border border-accent/[0.12] bg-[rgba(3,5,7,0.6)] p-[72px_64px] max-md:p-[44px_24px]"
      >
        {/* Gradient border glow */}
        <div className="pointer-events-none absolute inset-[-1px] rounded-[10px] bg-[linear-gradient(135deg,#00ff88_0%,#00d4ff_100%)] opacity-[0.12] -z-10" />
        {/* Glow 1 */}
        <div className="pointer-events-none absolute -top-[180px] -right-20 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(0,255,136,0.07)_0%,transparent_70%)]" />
        {/* Glow 2 */}
        <div className="pointer-events-none absolute -bottom-20 left-20 h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.05)_0%,transparent_70%)]" />

        <div className="mb-[14px] inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-accent">
          <span className="block h-px w-5 bg-accent" />
          Get started
        </div>
        <h2 className="mb-2.5 max-w-[440px] font-heading text-[clamp(28px,3.5vw,46px)] font-extrabold leading-[1.05] tracking-[-1.5px] text-text">
          Is your business invisible online?
        </h2>
        <p className="mb-11 text-[15px] font-light text-muted2">
          Get a free audit of your web presence. No commitment, no spam.
        </p>

        {status === "success" ? (
          <div className="flex items-center gap-3 rounded-[4px] border border-accent/30 bg-accent/5 px-6 py-4">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M4 9l4 4 6-7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-[15px] font-medium text-accent">
              We will be in touch within 24 hours
            </span>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="grid max-w-[560px] grid-cols-2 gap-3 max-md:grid-cols-1">
              <input
                type="text"
                placeholder="Business name"
                required
                value={form.businessName}
                onChange={(e) =>
                  setForm({ ...form, businessName: e.target.value })
                }
                className="col-span-full w-full rounded-[4px] border border-white/[0.09] bg-[rgba(3,5,7,0.9)] px-[18px] py-3.5 font-body text-[15px] font-light text-text outline-none placeholder:text-muted transition-all focus:border-accent/[0.35] focus:bg-accent/[0.02] focus:shadow-[0_0_0_3px_rgba(0,255,136,0.06)]"
              />
              <input
                type="email"
                placeholder="Email address"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="w-full rounded-[4px] border border-white/[0.09] bg-[rgba(3,5,7,0.9)] px-[18px] py-3.5 font-body text-[15px] font-light text-text outline-none placeholder:text-muted transition-all focus:border-accent/[0.35] focus:bg-accent/[0.02] focus:shadow-[0_0_0_3px_rgba(0,255,136,0.06)]"
              />
              <input
                type="text"
                placeholder="Your area (e.g. Strand)"
                required
                value={form.area}
                onChange={(e) =>
                  setForm({ ...form, area: e.target.value })
                }
                className="w-full rounded-[4px] border border-white/[0.09] bg-[rgba(3,5,7,0.9)] px-[18px] py-3.5 font-body text-[15px] font-light text-text outline-none placeholder:text-muted transition-all focus:border-accent/[0.35] focus:bg-accent/[0.02] focus:shadow-[0_0_0_3px_rgba(0,255,136,0.06)]"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="col-span-full flex items-center justify-between rounded-[4px] bg-[linear-gradient(135deg,#00ff88_0%,#00d4ff_100%)] px-7 py-4 font-body text-[15px] font-medium tracking-[0.01em] text-bg shadow-[0_4px_28px_rgba(0,255,136,0.2)] transition-all hover:-translate-y-px hover:shadow-[0_8px_44px_rgba(0,255,136,0.35)] disabled:opacity-50"
              >
                {status === "loading" ? "Submitting..." : "Get my free audit"}
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path
                    d="M3.75 9h10.5M9.75 4.5L14.25 9l-4.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <p className="col-span-full mt-1 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                POPIA compliant. We will never spam you. Expect a reply within
                24 hours.
              </p>
            </div>
            {status === "error" && (
              <p className="mt-3 text-sm text-red-400">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
