"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Code2,
  LayoutDashboard,
  Megaphone,
  MonitorCog,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";

const categories = ["All", "Development", "Design", "Business", "Marketing"];

const skills = [
  {
    name: "Frontend Development",
    category: "Development",
    level: 88,
    badge: "Core Strength",
    icon: Code2,
    short:
      "Building modern responsive interfaces using React, Next.js, TypeScript, and Tailwind CSS.",
    details:
      "I focus on creating clean, scalable, responsive frontend interfaces with strong component structure, smooth animation, and user-friendly layouts. This skill is used in my portfolio projects like Growpep Agency, ReviewPilot, ClientFlow, and personal branding systems.",
    usedIn: ["Growpep Agency", "ReviewPilot", "ClientFlow", "My Portfolio"],
    points: [
      "Responsive layouts for desktop, tablet, and mobile",
      "Reusable component-based UI structure",
      "Interactive cards, modals, filters, and tabs",
      "Clean design system with Tailwind CSS",
    ],
  },
  {
    name: "SaaS Dashboard UI",
    category: "Development",
    level: 82,
    badge: "Portfolio Power",
    icon: LayoutDashboard,
    short:
      "Designing CRM, admin panels, analytics dashboards, and SaaS-style product interfaces.",
    details:
      "I can build dashboard pages with sidebar navigation, KPI cards, charts, pipeline boards, client profiles, task management, settings pages, and reports. ClientFlow CRM is my main example of this skill.",
    usedIn: ["ClientFlow", "ReviewPilot"],
    points: [
      "Sidebar dashboard layout",
      "KPI cards and reports UI",
      "Pipeline and task boards",
      "Modal-based details and workflow actions",
    ],
  },
  {
    name: "UI/UX Design Thinking",
    category: "Design",
    level: 80,
    badge: "Premium Feel",
    icon: MonitorCog,
    short:
      "Creating clean, premium, conversion-focused layouts with strong visual hierarchy.",
    details:
      "My UI/UX approach focuses on clarity, spacing, typography, CTA placement, visual balance, and smooth user flow. I design websites that look professional and help visitors understand the offer quickly.",
    usedIn: ["Growpep Agency", "Growpep", "My Portfolio"],
    points: [
      "Premium section layout",
      "Clear content hierarchy",
      "Strong CTA placement",
      "Trust-focused design elements",
    ],
  },
  {
    name: "Animation & Interaction",
    category: "Design",
    level: 78,
    badge: "Interactive UI",
    icon: Sparkles,
    short:
      "Using Framer Motion-style animations, hover effects, modal transitions, and scroll reveals.",
    details:
      "I add professional interactions that improve the experience without making the website messy. Animations include scroll reveal, hover lift, modal transitions, tabs, sliders, accordion, and animated progress bars.",
    usedIn: ["ClientFlow", "Growpep Agency", "Personal Branding"],
    points: [
      "Framer Motion section reveal",
      "Hover micro-interactions",
      "Animated modal transitions",
      "Interactive cards and accordions",
    ],
  },
  {
    name: "Conversion-Focused Websites",
    category: "Business",
    level: 84,
    badge: "Client Winning",
    icon: TrendingUp,
    short:
      "Building websites that guide visitors toward trust, inquiry, booking, and purchase.",
    details:
      "A website should not just look good. It should help businesses get leads. I structure hero sections, service blocks, pricing, case studies, testimonials, FAQs, and contact flows to increase trust and action.",
    usedIn: ["Growpep Agency", "Growpep", "ReviewPilot"],
    points: [
      "Lead-focused hero sections",
      "Trust badges and proof blocks",
      "Pricing and FAQ conversion flow",
      "WhatsApp and email CTA strategy",
    ],
  },
  {
    name: "Project Case Study Writing",
    category: "Business",
    level: 75,
    badge: "Portfolio Strategy",
    icon: BarChart3,
    short:
      "Presenting projects with problem, solution, tech stack, features, and result.",
    details:
      "I create portfolio project cards that open detailed case-study modals. Each modal explains the real-world problem, the solution, technology used, features, live link, GitHub link, and business value.",
    usedIn: ["ClientFlow", "ReviewPilot", "Growpep Agency"],
    points: [
      "Problem and solution explanation",
      "Feature breakdown",
      "Tech stack presentation",
      "Business value and result positioning",
    ],
  },
  {
    name: "WordPress Development",
    category: "Development",
    level: 72,
    badge: "Service Skill",
    icon: ShieldCheck,
    short:
      "Building and improving WordPress websites with sections, SEO basics, and client-focused layouts.",
    details:
      "WordPress is useful for client websites that need easy content management. I can work on landing pages, service pages, footer sections, FAQ, on-page SEO structure, and visual improvements.",
    usedIn: ["Client Work", "Service Websites"],
    points: [
      "WordPress section design",
      "Landing page layout improvement",
      "On-page SEO structure",
      "Client website customization",
    ],
  },
  {
    name: "SEO Structure",
    category: "Marketing",
    level: 70,
    badge: "Growth Skill",
    icon: SearchCheck,
    short:
      "Planning headings, page structure, service content, FAQ, and metadata direction for SEO.",
    details:
      "I understand how website sections should be structured for search engines and users. I focus on clear headings, service descriptions, internal flow, FAQ sections, and technical SEO basics.",
    usedIn: ["Growpep", "Reviews Service", "Agency Pages"],
    points: [
      "SEO-friendly headings",
      "Service page content structure",
      "FAQ for search intent",
      "Technical SEO basics",
    ],
  },
  {
    name: "Social Media Content Systems",
    category: "Marketing",
    level: 68,
    badge: "Marketing Skill",
    icon: Megaphone,
    short:
      "Creating content structure, post ideas, captions, and profile positioning for social platforms.",
    details:
      "Social media management helps brands stay active and professional. I can create content categories, post ideas, captions, profile optimization, and basic engagement strategy.",
    usedIn: ["Freelance Services", "Personal Branding"],
    points: [
      "Content calendar ideas",
      "Post category planning",
      "Caption structure",
      "Profile positioning",
    ],
  },
];

export default function Skills() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<(typeof skills)[0] | null>(null);

  const filteredSkills = useMemo(() => {
    if (active === "All") return skills;
    return skills.filter((skill) => skill.category === active);
  }, [active]);

  return (
    <section id="skills" className="relative overflow-hidden py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-300"
          >
            <Sparkles size={17} />
            Skills
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black tracking-tight text-[var(--text)] md:text-6xl"
          >
            Skills that help me build{" "}
            <span className="gradient-text">client-winning digital products</span>
          </motion.h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Click any skill to see how I use it, which projects apply it, and
            how it helps clients get better websites and digital systems.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`rounded-full border px-5 py-3 text-sm font-black transition ${
                active === category
                  ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                  : "border-white/10 bg-white/[0.04] text-slate-400 hover:text-[var(--text)]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <motion.button
                  layout
                  key={skill.name}
                  type="button"
                  onClick={() => setSelected(skill)}
                  initial={{ opacity: 0, y: 22, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.96 }}
                  transition={{ duration: 0.28, delay: index * 0.03 }}
                  whileHover={{ y: -8 }}
                  className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-6 text-left transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
                >
                  <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-cyan-400/10 blur-3xl opacity-0 transition group-hover:opacity-100" />

                  <div className="relative z-10">
                    <div className="mb-6 flex items-center justify-between">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                        <Icon size={25} />
                      </span>

                      <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 text-xs font-black text-yellow-300">
                        {skill.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl font-black text-[var(--text)]">
                      {skill.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {skill.short}
                    </p>

                    <div className="mt-6">
                      <div className="mb-2 flex justify-between text-xs">
                        <span className="font-black uppercase tracking-[0.18em] text-slate-500">
                          Skill Level
                        </span>
                        <span className="font-black text-cyan-300">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="h-3 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8 }}
                          className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-300"
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {skill.usedIn.slice(0, 3).map((project) => (
                        <span
                          key={project}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-slate-300"
                        >
                          {project}
                        </span>
                      ))}
                    </div>

                    <p className="mt-6 inline-flex items-center gap-2 text-sm font-black text-cyan-300">
                      View skill details <ArrowRight size={15} />
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {[
            {
              title: "Development Skill",
              desc: "Modern frontend and full-stack learning path focused on real projects.",
              icon: Code2,
            },
            {
              title: "Design Skill",
              desc: "Premium layout, spacing, animation, and conversion-focused UI thinking.",
              icon: MonitorCog,
            },
            {
              title: "Business Skill",
              desc: "Understanding client needs, service positioning, and portfolio strategy.",
              icon: TrendingUp,
            },
          ].map((item, index) => {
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
              aria-label="Close skill modal"
            />

            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.96 }}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[34px] border border-cyan-400/25 bg-[#020617] p-6 shadow-2xl shadow-cyan-400/10 md:p-8"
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
                    {selected.category} Skill
                  </p>
                  <h2 className="text-3xl font-black text-white md:text-5xl">
                    {selected.name}
                  </h2>
                  <p className="mt-4 text-base leading-8 text-slate-300">
                    {selected.details}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <BarChart3 className="mb-4 text-cyan-300" />
                  <h3 className="text-lg font-black text-white">Level</h3>
                  <p className="mt-2 text-3xl font-black text-cyan-300">
                    {selected.level}%
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <Sparkles className="mb-4 text-cyan-300" />
                  <h3 className="text-lg font-black text-white">Badge</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {selected.badge}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <TrendingUp className="mb-4 text-cyan-300" />
                  <h3 className="text-lg font-black text-white">Category</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {selected.category}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-5 md:grid-cols-[0.9fr_1.1fr]">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <h3 className="mb-5 text-xl font-black text-white">
                    Used In Projects
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {selected.usedIn.map((project) => (
                      <span
                        key={project}
                        className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-black text-cyan-200"
                      >
                        {project}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <h3 className="mb-5 text-xl font-black text-white">
                    What I Can Do With This Skill
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {selected.points.map((point) => (
                      <p
                        key={point}
                        className="flex gap-2 rounded-2xl border border-white/10 bg-[#020617]/70 p-4 text-sm leading-6 text-slate-300"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-cyan-300"
                        />
                        {point}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-3xl border border-yellow-400/20 bg-yellow-400/10 p-5">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h3 className="text-xl font-black text-white">
                      Want me to use {selected.name} in your project?
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      I can build interactive websites, dashboards, landing
                      pages, and portfolio systems with this skill.
                    </p>
                  </div>

                  <a
                    href="https://wa.me/8801716506412"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-black text-white hover:bg-blue-500"
                  >
                    Contact Me <ArrowRight size={17} />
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