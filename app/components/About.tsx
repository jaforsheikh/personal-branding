"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Download,
  GraduationCap,
  Lightbulb,
  Rocket,
  Sparkles,
  Target,
  UserRound,
  X,
} from "lucide-react";

const tabs = ["About", "Mission", "Why Hire Me"];

const infoCards = [
  {
    title: "Full Stack Web Development",
    icon: Code2,
    badge: "Core Skill",
    short:
      "I build modern websites and dashboards using Next.js, React, Tailwind CSS, Node.js, and MongoDB.",
    details:
      "I focus on building responsive, fast, animated, and conversion-focused web experiences. My development style combines clean UI, reusable components, smooth animation, and practical business functionality.",
    points: [
      "Next.js & React frontend development",
      "Tailwind CSS premium UI design",
      "Dashboard and SaaS interface development",
      "Reusable component-based structure",
    ],
  },
  {
    title: "Client-Focused Website Design",
    icon: Target,
    badge: "Business Focus",
    short:
      "I design websites that are not only beautiful but also focused on trust, leads, and conversion.",
    details:
      "A good website should explain the offer clearly, build trust quickly, and guide visitors toward action. I design sections, CTAs, service blocks, project showcases, and contact flows with business goals in mind.",
    points: [
      "Conversion-focused layout",
      "Strong CTA placement",
      "Trust-building sections",
      "Service and portfolio positioning",
    ],
  },
  {
    title: "Freelance Growth Mindset",
    icon: Rocket,
    badge: "Professional Goal",
    short:
      "I am building practical skills to serve clients through websites, dashboards, and digital service systems.",
    details:
      "My goal is to become a strong freelance web developer who can help agencies, businesses, and personal brands build online presence through modern websites, CRM dashboards, landing pages, and digital systems.",
    points: [
      "Freelance client communication",
      "Project-based learning",
      "Business-oriented development",
      "Long-term skill growth",
    ],
  },
];

const timeline = [
  {
    year: "2017",
    title: "Masters in Economics",
    desc: "Completed Masters in Economics from Khulna BL College.",
    icon: GraduationCap,
  },
  {
    year: "2024+",
    title: "Web Development Journey",
    desc: "Focused on MERN stack, Next.js, TypeScript, Tailwind CSS, and modern UI development.",
    icon: Code2,
  },
  {
    year: "Now",
    title: "Portfolio & Freelance Growth",
    desc: "Building premium projects like Growpep, ReviewPilot, ClientFlow, and personal branding portfolio.",
    icon: BriefcaseBusiness,
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState("About");
  const [selected, setSelected] = useState<(typeof infoCards)[0] | null>(null);

  return (
    <section id="about" className="relative overflow-hidden py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-300"
          >
            <UserRound size={17} />
            About Me
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black tracking-tight text-[var(--text)] md:text-6xl"
          >
            I build digital experiences that feel{" "}
            <span className="gradient-text">premium, useful, and client-ready</span>
          </motion.h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            I am J@far Shaikh, a Full Stack Web Developer focused on modern
            websites, interactive portfolios, SaaS dashboards, and business-focused
            digital systems.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[34px] p-6 md:p-8"
          >
            <div className="flex flex-wrap gap-3">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full border px-5 py-3 text-sm font-black transition ${
                    activeTab === tab
                      ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                      : "border-white/10 bg-white/[0.04] text-slate-400 hover:text-[var(--text)]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.25 }}
                className="mt-8"
              >
                {activeTab === "About" && (
                  <div>
                    <h3 className="text-3xl font-black text-[var(--text)]">
                      Full Stack Developer with a business-first mindset.
                    </h3>
                    <p className="mt-5 text-base leading-8 text-slate-400">
                      I create professional websites and dashboard interfaces
                      that help businesses present their services, build trust,
                      capture leads, and improve their online presence. My focus
                      is clean design, smooth animation, responsive layout, and
                      practical functionality.
                    </p>
                  </div>
                )}

                {activeTab === "Mission" && (
                  <div>
                    <h3 className="text-3xl font-black text-[var(--text)]">
                      My mission is to build websites that work for business.
                    </h3>
                    <p className="mt-5 text-base leading-8 text-slate-400">
                      I do not want to build only good-looking pages. I want to
                      build websites that explain services clearly, guide users
                      smoothly, and help clients get more leads, more trust, and
                      better brand positioning.
                    </p>
                  </div>
                )}

                {activeTab === "Why Hire Me" && (
                  <div>
                    <h3 className="text-3xl font-black text-[var(--text)]">
                      Why clients should hire me.
                    </h3>

                    <div className="mt-6 space-y-4">
                      {[
                        "I focus on modern UI with real business purpose.",
                        "I can build responsive websites, landing pages, dashboards, and portfolio systems.",
                        "I care about animation, details, clean layout, and conversion.",
                        "I build projects section-by-section so future updates become easy.",
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                        >
                          <CheckCircle2 className="mt-1 shrink-0 text-cyan-300" />
                          <p className="text-sm leading-7 text-slate-300">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="https://www.fiverr.com/users/jafarsheikh/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-4 text-sm font-black text-white transition hover:bg-blue-500"
              >
                Hire on Fiverr <ArrowRight size={17} />
              </a>

              <a
                href="https://www.upwork.com/freelancers/~013bed4716411f1e60"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-black text-[var(--text)] transition hover:border-cyan-400 hover:text-cyan-300"
              >
                View Upwork <BriefcaseBusiness size={17} />
              </a>
            </div>
          </motion.div>

          <div className="grid gap-5">
            {infoCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.button
                  key={card.title}
                  type="button"
                  onClick={() => setSelected(card)}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ x: 8 }}
                  className="group rounded-[28px] border border-white/10 bg-white/[0.04] p-5 text-left transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
                >
                  <div className="flex gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                      <Icon size={24} />
                    </span>

                    <div>
                      <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-yellow-300">
                        {card.badge}
                      </p>
                      <h3 className="text-2xl font-black text-[var(--text)]">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {card.short}
                      </p>
                      <p className="mt-4 inline-flex items-center gap-2 text-sm font-black text-cyan-300">
                        View details <ArrowRight size={15} />
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="mt-16">
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400/10 text-yellow-300">
              <Award />
            </span>
            <div>
              <h3 className="text-3xl font-black text-[var(--text)]">
                Journey & Qualification
              </h3>
              <p className="text-sm text-slate-400">
                Education, skill growth, and freelance-focused development path.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {timeline.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="glass-card rounded-[28px] p-6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                      <Icon size={23} />
                    </span>
                    <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 text-xs font-black text-yellow-300">
                      {item.year}
                    </span>
                  </div>

                  <h4 className="text-xl font-black text-[var(--text)]">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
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
              aria-label="Close about modal"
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
                    {selected.badge}
                  </p>
                  <h2 className="text-3xl font-black text-white md:text-5xl">
                    {selected.title}
                  </h2>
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
                      Focus {index + 1}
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
                      Want to work together?
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      Contact me for websites, dashboards, portfolio, and
                      landing page projects.
                    </p>
                  </div>

                  <a
                    href="https://wa.me/8801716506412"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-black text-white hover:bg-blue-500"
                  >
                    WhatsApp Me <ArrowRight size={17} />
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