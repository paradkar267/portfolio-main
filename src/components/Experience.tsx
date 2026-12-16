import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileBadge2,
  UserCheck,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { EASE, LineReveal, Reveal, SectionTag } from "./fx";

const INTERNSHIP_DELIVERABLES = [
  {
    title: "E-Commerce Platform",
    detail:
      "Built the backend and admin panel for a D2C store for traditional Rajasthani clothing and jewellery using Next.js, TypeScript, Prisma, and Neon PostgreSQL, with Razorpay payments, Cloudinary media, and Better Auth.",
  },
  {
    title: "Digital Template Marketplace",
    detail:
      "Built the cart and checkout flow using React, Supabase, and Razorpay, including coupon validation, a multi-step checkout, and cross-sell recommendations.",
  },
  {
    title: "Real Estate CRM",
    detail:
      "Developed a property recommendation chatbot and a blog section for a real estate CRM platform built on Next.js and Supabase.",
  },
  {
    title: "Luxury Ethnic Wear Store",
    detail:
      "Built an admin dashboard with order analytics, set up WhatsApp Business API notifications via Meta Cloud API, and carried out full site redesigns.",
  },
];

const EXPERIENCE_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Prisma",
  "Neon PostgreSQL",
  "Supabase",
  "Razorpay",
  "Better Auth",
  "Cloudinary",
  "Meta Cloud API",
];

const CERTIFICATE_URL = "/Bizleap_Internship_Certificate.pdf";

export default function Experience() {
  const [certOpen, setCertOpen] = useState(false);

  useEffect(() => {
    if (!certOpen) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } })
      .__lenis;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCertOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [certOpen]);

  return (
    <section id="experience" className="relative">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionTag index="02" label="Experience &amp; Credentials" />
            <h2 className="mt-5 font-xwide text-[8vw] font-extrabold uppercase leading-[1] tracking-[-0.015em] sm:text-[5.5vw] lg:text-[3.4vw]">
              <LineReveal>Industry work</LineReveal>
              <LineReveal delay={0.08}>
                in{" "}
                <span className="serif-it font-normal normal-case text-accent">
                  production
                </span>
                <span className="text-accent">.</span>
              </LineReveal>
            </h2>
          </div>

          <Reveal
            delay={0.12}
            className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
          >
            <span className="flex items-baseline gap-2">
              <span className="font-xwide text-2xl font-bold leading-none text-accent">
                06
              </span>
              months
            </span>
            <span className="h-6 w-px bg-line" aria-hidden />
            <span className="flex items-baseline gap-2">
              <span className="font-xwide text-2xl font-bold leading-none">04</span>
              client platforms
            </span>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          {/* ================= LEFT: Internship role & deliverables ================= */}
          <Reveal delay={0.1} y={36}>
            <article className="bg-anim group flex h-full flex-col rounded-[24px] border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-500 hover:border-line-strong hover:shadow-[var(--shadow)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft">
                    <Briefcase size={14} strokeWidth={1.8} />
                  </span>
                  Full-Stack Internship
                </p>
                <span className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-muted">
                  <Calendar size={11} className="text-accent" />
                  01 Jun 2026 – 01 Dec 2026
                </span>
              </div>

              <div className="mt-5">
                <h3 className="font-xwide text-xl font-extrabold uppercase tracking-tight sm:text-2xl">
                  Full Stack Developer Intern
                </h3>
                <p className="serif-it mt-1 text-[17px] text-ink2">
                  Bizleap Inc · Nagpur, Maharashtra
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-line bg-surface2/70 px-4 py-3 text-[12.5px] text-ink2">
                <span className="flex items-center gap-2">
                  <UserCheck size={14} className="shrink-0 text-accent" />
                  <span>
                    Guided by{" "}
                    <strong className="font-semibold text-ink">
                      Mr. Indrajit Kshirsagar
                    </strong>{" "}
                    (General Manager, Operations &amp; Technology)
                  </span>
                </span>
              </div>

              {/* Deliverables grid */}
              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {INTERNSHIP_DELIVERABLES.map((item, i) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-line bg-surface2/55 p-4 transition-colors duration-300 hover:border-line-strong"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="flex items-center gap-2 text-[13.5px] font-bold text-ink">
                        <CheckCircle2 size={14} className="shrink-0 text-accent" />
                        {item.title}
                      </p>
                      <span className="font-mono text-[9.5px] tracking-[0.2em] text-muted">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-ink2">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                {EXPERIENCE_STACK.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-line bg-surface2 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink2 transition-colors group-hover:border-line-strong"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          {/* ================= RIGHT: Verified Certificate Card ================= */}
          <Reveal delay={0.2} y={36}>
            <aside className="bg-anim group flex h-full flex-col justify-between rounded-[24px] border border-line bg-surface p-6 transition-[border-color,box-shadow] duration-500 hover:border-line-strong hover:shadow-[var(--shadow)] sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft">
                      <Award size={15} strokeWidth={1.8} />
                    </span>
                    Verified Credential
                  </p>
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Completed
                  </span>
                </div>

                {/* Tactile certificate summary card */}
                <div className="mt-5 rounded-2xl border border-line bg-surface2/75 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-accent">
                        <FileBadge2 size={20} strokeWidth={1.7} />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                          Certificate of Completion
                        </p>
                        <h4 className="mt-0.5 text-[15px] font-bold leading-snug text-ink">
                          Internship Completion Certificate
                        </h4>
                      </div>
                    </div>
                  </div>

                  <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-[12.5px]">
                    <div className="flex items-start justify-between gap-3">
                      <dt className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        <Building2 size={12} /> Issuer
                      </dt>
                      <dd className="text-right font-semibold text-ink">
                        BIZLEAP INC, Nagpur
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        Issued Date
                      </dt>
                      <dd className="text-right font-medium text-ink2">01 Dec 2026</dd>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        Duration
                      </dt>
                      <dd className="text-right font-medium text-ink2">
                        01/06/2026 – 01/12/2026
                      </dd>
                    </div>
                    <div className="flex flex-col gap-1 border-t border-line/70 pt-2.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        Certified Project
                      </dt>
                      <dd className="font-semibold leading-snug text-ink">
                        Design and Development of the Rajwadi Rajput Full Stack E-Commerce
                        Website
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setCertOpen(true)}
                  data-hover
                  className="group/btn flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-[12px] font-bold uppercase tracking-[0.14em] text-accent-ink transition-colors duration-300 hover:bg-accent-deep"
                >
                  <Eye size={15} />
                  View Certificate
                </button>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={CERTIFICATE_URL}
                    target="_blank"
                    rel="noreferrer"
                    data-hover
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-line-strong px-4 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-surface2"
                  >
                    <ExternalLink size={13} /> Open PDF
                  </a>
                  <a
                    href={CERTIFICATE_URL}
                    download="Yash_Paradkar_Bizleap_Certificate.pdf"
                    data-hover
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-line-strong px-4 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-bg"
                  >
                    <Download size={13} /> Download
                  </a>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>

      {/* ================= Certificate Viewer Modal ================= */}
      <AnimatePresence>
        {certOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            data-lenis-prevent
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setCertOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 16 }}
              transition={{ duration: 0.3, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent-soft text-accent">
                    <Award size={18} />
                  </span>
                  <div>
                    <h3 className="font-headline text-sm font-bold text-ink">
                      Bizleap Inc — Internship Completion Certificate
                    </h3>
                    <p className="font-mono text-[10px] text-muted">
                      Issued 01 Dec 2026 · 01 Jun 2026 – 01 Dec 2026
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={CERTIFICATE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:border-line-strong hover:bg-surface2"
                  >
                    <ExternalLink size={13} /> Open
                  </a>
                  <a
                    href={CERTIFICATE_URL}
                    download="Yash_Paradkar_Bizleap_Certificate.pdf"
                    className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-ink transition-colors hover:bg-accent-deep"
                  >
                    <Download size={13} /> Download
                  </a>
                  <button
                    onClick={() => setCertOpen(false)}
                    className="grid h-8 w-8 place-items-center rounded-lg text-ink2 transition-colors hover:bg-surface2 hover:text-ink"
                    aria-label="Close certificate viewer"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="h-full w-full overflow-hidden bg-[#1e1e1e]">
                <iframe
                  src={CERTIFICATE_URL}
                  title="Bizleap Internship Completion Certificate"
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
