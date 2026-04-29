"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  GraduationCap,
  Rocket,
  Sparkles,
  Target,
  X,
} from "lucide-react";

const timeline = [
  {
    year: "2017",
    title: "Masters in Economics",
    type: "Academic Qualification",
    place: "Khulna BL College",
    icon: GraduationCap,
    short:
      "Completed Masters in Economics, which helped me build analytical thinking and problem-solving mindset.",
    details:
      "My academic background in Economics helped me understand business, decision-making, market behavior, and analytical thinking. These skills now help me design client-focused websites and digital systems with business value in mind.",
    points: [
      "Completed Masters in Economics",
      "Studied business and market-related thinking",
      "Built analytical mindset",
      "Improved problem-solving ability",
    ],
  },
  {
    year: "2024+",
    title: "MERN & Next.js Learning Journey",
    type: "Technical Growth",
    place: "Self-learning + Practical Projects",
    icon: Code2,
    short:
      "Focused on HTML, CSS, JavaScript, React, Next.js, TypeScript, Node.js, Express, and MongoDB.",
    details:
      "I am building practical development skills by learning modern frontend and full-stack technologies. My focus is not only learning theory but building real portfolio projects like Growpep, ReviewPilot, ClientFlow, and personal branding portfolio.",
    points: [
      "HTML, CSS, JavaScript foundation",
      "React and Next.js app development",
      "TypeScript and Tailwind CSS UI systems",
      "Node.js, Express, MongoDB full-stack path",
    ],
  },
  {
    year: "2025+",
    title: "Premium Portfolio Project Building",
    type: "Project-Based Experience",
    place: "Live Projects + GitHub",
    icon: BriefcaseBusiness,
    short:
      "Built multiple live portfolio projects to showcase SaaS UI, agency websites, dashboards, and client-focused design.",
    details:
      "I created 6 portfolio projects that show different business use cases: agency website, AI reputation SaaS, CRM dashboard, brand website, client project, and previous portfolio. These projects demonstrate design, development, animation, and product thinking.",
    points: [
      "Growpep Agency website",
      "ReviewPilot AI reputation SaaS",
      "ClientFlow CRM dashboard",
      "Portfolio and client-facing projects",
    ],
  },
  {
    year: "Now",
    title: "Freelance Career Growth",
    type: "Professional Direction",
    place: "Fiverr + Upwork + Direct Clients",
    icon: Rocket,
    short:
      "Focused on building client-winning websites, dashboards, landing pages, and reputation-focused digital systems.",
    details:
      "My current goal is to become a strong freelance full stack web developer. I am building my personal brand, improving portfolio quality, creating service-ready projects, and positioning myself for clients on Fiverr, Upwork, LinkedIn, and direct outreach.",
    points: [
      "Fiverr and Upwork profile positioning",
      "Client-focused portfolio building",
      "Website and dashboard service packages",
      "Long-term freelance business growth",
    ],
  },
];

const highlights = [
  {
    title: "Business Understanding",
    desc: "Economics background helps me think about clients, markets, and conversion.",
    icon: Target,
  },
  {
    title: "Project-Based Learning",
    desc: "I learn by building real-world websites, dashboards, and SaaS-style interfaces.",
    icon: BookOpenCheck,
  },
  {
    title: "Client-Ready Mindset",
    desc: "Every section is planned to look professional and help clients trust the work.",
    icon: Award,
  },
];

export default function Qualification() {
  const [selected, setSelected] = useState<(typeof timeline)[0] | null>(null);

  return (
    <section id="qualification" className="relative overflow-hidden py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-300"
          >
            <GraduationCap size={17} />
            Qualification
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black tracking-tight text-[var(--text)] md:text-6xl"
          >
            My education, learning path, and{" "}
            <span className="gradient-text">professional growth journey</span>
          </motion.h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Click any timeline item to see details about my academic background,
            technical journey, portfolio building, and freelance career direction.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-400/0 via-cyan-400/40 to-cyan-400/0 md:left-1/2 md:block" />

          <div className="space-y-8">
            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isRight = index % 2 !== 0;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: index * 0.08 }}
                  className={`relative grid gap-6 md:grid-cols-2 ${
                    isRight ? "" : ""
                  }`}
                >
                  <div className={`${isRight ? "md:col-start-2" : ""}`}>
                    <motion.button
                      type="button"
                      onClick={() => setSelected(item)}
                      whileHover={{ y: -8 }}
                      className="group relative w-full overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.04] p-6 text-left transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
                    >
                      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl opacity-0 transition group-hover:opacity-100" />

                      <div className="relative z-10">
                        <div className="mb-6 flex items-center justify-between gap-4">
                          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                            <Icon size={25} />
                          </span>

                          <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2 text-xs font-black text-yellow-300">
                            {item.year}
                          </span>
                        </div>

                        <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
                          {item.type}
                        </p>

                        <h3 className="text-2xl font-black text-[var(--text)]">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm font-bold text-slate-300">
                          {item.place}
                        </p>

                        <p className="mt-4 text-sm leading-7 text-slate-400">
                          {item.short}
                        </p>

                        <p className="mt-6 inline-flex items-center gap-2 text-sm font-black text-cyan-300">
                          View details <ArrowRight size={15} />
                        </p>
                      </div>
                    </motion.button>
                  </div>

                  <div className="absolute left-1/2 top-8 hidden -translate-x-1/2 md:block">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-[#020617]">
                      <span className="h-3 w-3 rounded-full bg-cyan-300" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="glass-card rounded-[28px] p-6"
              >
                <Icon className="mb-5 text-cyan-300" size={28} />
                <h3 className="text-2xl font-black text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 px-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute inset-0"
              aria-label="Close qualification modal"
            />

            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.96 }}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[34px] border border-cyan-400/25 bg-[#020617] p-6 shadow-2xl shadow-cyan-400/10 md:p-8"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white hover:bg-red-500/20"
              >
                <X size={20} />
              </button>

              <div className="mb-8 flex items-start gap-4 pr-12">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                  <selected.icon size={30} />
                </span>

                <div>
                  <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">
                    {selected.year} • {selected.type}
                  </p>
                  <h2 className="text-3xl font-black text-white md:text-5xl">
                    {selected.title}
                  </h2>
                  <p className="mt-2 text-sm font-bold text-cyan-300">
                    {selected.place}
                  </p>
                  <p className="mt-4 text-base leading-8 text-slate-300">
                    {selected.details}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {selected.points.map((point, index) => (
                  <div
                    key={point}
                    className="rounded-3xl border border-white/10 bg-white/[0.04] p-5"
                  >
                    <CheckCircle2 className="mb-4 text-cyan-300" />
                    <h3 className="text-lg font-black text-white">
                      Detail {index + 1}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 rounded-3xl border border-yellow-400/20 bg-yellow-400/10 p-5">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h3 className="text-xl font-black text-white">
                      This journey shapes how I build projects.
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      I combine business understanding, technical learning, and
                      project-based execution to build client-ready websites.
                    </p>
                  </div>

                  <a
                    href="#projects"
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-black text-white hover:bg-blue-500"
                  >
                    View Projects <ArrowRight size={17} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}