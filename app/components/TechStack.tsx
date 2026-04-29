"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  Globe2,
  Layers3,
  MonitorCog,
  Server,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";

const categories = ["All", "Frontend", "Backend", "Database", "Tools"];

const techStack = [
  {
    name: "HTML",
    category: "Frontend",
    level: "Advanced",
    experience: "Strong foundation",
    projects: "All website projects",
    icon: "🌐",
    desc: "Semantic structure for landing pages, portfolio sections, and business websites.",
    details:
      "HTML is the foundation of every website I build. I use clean semantic structure so pages are easier to maintain, SEO-friendly, and accessible.",
    points: [
      "Semantic layout structure",
      "SEO-friendly markup",
      "Reusable section structure",
      "Clean content hierarchy",
    ],
  },
  {
    name: "CSS",
    category: "Frontend",
    level: "Advanced",
    experience: "Strong UI styling",
    projects: "All UI projects",
    icon: "🎨",
    desc: "Responsive layouts, gradients, glass cards, hover effects, and premium visual design.",
    details:
      "CSS helps me create polished visuals, responsive sections, spacing systems, effects, and layout control. I focus on clean design and maintainable styling.",
    points: [
      "Responsive layout",
      "Animation support",
      "Hover interactions",
      "Premium spacing and balance",
    ],
  },
  {
    name: "JavaScript",
    category: "Frontend",
    level: "Intermediate+",
    experience: "Dynamic UI",
    projects: "Portfolio, dashboards, CRM",
    icon: "JS",
    desc: "Interactive logic, dynamic UI state, form behavior, filters, and modals.",
    details:
      "JavaScript makes the portfolio interactive. I use it for filters, tabs, modals, sliders, toggles, search, and client-side interactions.",
    points: [
      "DOM and UI logic",
      "Interactive components",
      "State-based behavior",
      "Form and event handling",
    ],
  },
  {
    name: "TypeScript",
    category: "Frontend",
    level: "Intermediate",
    experience: "Type-safe apps",
    projects: "ClientFlow, ReviewPilot",
    icon: "TS",
    desc: "Type-safe code for scalable Next.js and React applications.",
    details:
      "TypeScript helps me write safer code, reduce mistakes, and build scalable applications with clear data structures.",
    points: [
      "Type-safe components",
      "Better project maintainability",
      "Cleaner props and data models",
      "Reduced runtime mistakes",
    ],
  },
  {
    name: "React",
    category: "Frontend",
    level: "Intermediate+",
    experience: "Component-based UI",
    projects: "All modern projects",
    icon: "⚛️",
    desc: "Reusable components, state management, modals, tabs, and dynamic sections.",
    details:
      "React is my main UI library for creating reusable components and interactive frontend systems. I use it to build scalable, section-based portfolios and dashboards.",
    points: [
      "Reusable components",
      "Hooks and state logic",
      "Interactive UI",
      "Component architecture",
    ],
  },
  {
    name: "Next.js",
    category: "Frontend",
    level: "Intermediate+",
    experience: "App Router projects",
    projects: "Growpep, ClientFlow, ReviewPilot",
    icon: "▲",
    desc: "Modern web apps, portfolio sites, dashboards, routing, and deployment-ready structure.",
    details:
      "Next.js is my preferred framework for premium websites and dashboard projects. I use App Router, section-based architecture, optimized images, and deployment-friendly setup.",
    points: [
      "App Router routing",
      "Optimized image handling",
      "Production-ready structure",
      "Vercel deployment workflow",
    ],
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    level: "Advanced",
    experience: "Premium UI design",
    projects: "Growpep, ClientFlow, Portfolio",
    icon: "💨",
    desc: "Fast responsive UI, glassmorphism, gradients, cards, and clean design systems.",
    details:
      "Tailwind CSS helps me build fast, consistent, and responsive UI. I use it for spacing, grids, dark themes, hover effects, and premium component styling.",
    points: [
      "Responsive grids",
      "Dark/light theme UI",
      "Fast component styling",
      "Consistent design system",
    ],
  },
  {
    name: "Framer Motion",
    category: "Frontend",
    level: "Intermediate",
    experience: "Smooth animation",
    projects: "Portfolio, ClientFlow",
    icon: "🎬",
    desc: "Page animations, modal transitions, hover effects, and scroll reveal animations.",
    details:
      "Framer Motion adds polished motion to the portfolio. I use it for section reveal, card hover, modal transitions, sliders, and interactive micro-animations.",
    points: [
      "Scroll reveal animation",
      "Modal transition",
      "Hover movement",
      "Smooth component motion",
    ],
  },
  {
    name: "Node.js",
    category: "Backend",
    level: "Learning+",
    experience: "Backend foundation",
    projects: "MERN learning projects",
    icon: "🟢",
    desc: "Backend runtime for API logic, server-side features, and full-stack projects.",
    details:
      "Node.js is part of my full-stack learning path. I use it to understand backend logic, API development, authentication flow, and server-side systems.",
    points: [
      "Backend runtime",
      "API foundation",
      "Server-side logic",
      "Full-stack workflow",
    ],
  },
  {
    name: "Express.js",
    category: "Backend",
    level: "Learning+",
    experience: "API development",
    projects: "MERN practice",
    icon: "🚏",
    desc: "REST API structure, routes, middleware, and backend service architecture.",
    details:
      "Express.js helps create simple and scalable backend APIs. I use it for routes, controllers, middleware, and backend service structure.",
    points: [
      "REST APIs",
      "Middleware",
      "Routes and controllers",
      "Backend structure",
    ],
  },
  {
    name: "MongoDB",
    category: "Database",
    level: "Learning+",
    experience: "Database basics",
    projects: "MERN apps",
    icon: "🍃",
    desc: "NoSQL database for users, clients, leads, products, and dashboard data.",
    details:
      "MongoDB is useful for flexible data storage in full-stack apps. It fits CRM, dashboard, portfolio admin, and business data systems.",
    points: [
      "NoSQL data storage",
      "Flexible schema",
      "CRM data structure",
      "MERN stack database",
    ],
  },
  {
    name: "Firebase",
    category: "Database",
    level: "Learning+",
    experience: "Auth/data tools",
    projects: "Practice apps",
    icon: "🔥",
    desc: "Authentication, database, hosting, and quick app backend support.",
    details:
      "Firebase is useful for fast authentication, real-time database features, and quick app prototypes.",
    points: [
      "Authentication",
      "Realtime data",
      "Fast prototype backend",
      "Hosting support",
    ],
  },
  {
    name: "Git",
    category: "Tools",
    level: "Intermediate",
    experience: "Version control",
    projects: "All GitHub projects",
    icon: "🔧",
    desc: "Version control, commits, branches, GitHub workflow, and project tracking.",
    details:
      "Git is essential for managing project versions, committing changes, pushing to GitHub, and working safely with deployment workflows.",
    points: [
      "Commit history",
      "GitHub push workflow",
      "Project versioning",
      "Deployment workflow",
    ],
  },
  {
    name: "Vercel",
    category: "Tools",
    level: "Intermediate",
    experience: "Deployment",
    projects: "All live projects",
    icon: "▲",
    desc: "Fast deployment for Next.js websites and portfolio projects.",
    details:
      "Vercel is my main deployment platform for Next.js projects. It helps me publish live demos quickly and keep portfolio projects online.",
    points: [
      "Next.js hosting",
      "Live demo deployment",
      "Production build workflow",
      "GitHub integration",
    ],
  },
];

export default function TechStack() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<(typeof techStack)[0] | null>(null);

  const filteredTech = useMemo(() => {
    if (active === "All") return techStack;
    return techStack.filter((tech) => tech.category === active);
  }, [active]);

  return (
    <section id="tech" className="relative overflow-hidden py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-300"
          >
            <Layers3 size={17} />
            Tech Stack
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black tracking-tight text-[var(--text)] md:text-6xl"
          >
            Technologies I use to build{" "}
            <span className="gradient-text">premium digital products</span>
          </motion.h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Click any technology to see where I use it, my skill level, project
            examples, and real-world application.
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

        <motion.div layout className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredTech.map((tech, index) => (
              <motion.button
                layout
                key={tech.name}
                onClick={() => setSelected(tech)}
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.96 }}
                transition={{ duration: 0.28, delay: index * 0.025 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-5 text-left transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
              >
                <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl opacity-0 transition group-hover:opacity-100" />

                <div className="relative z-10">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-[#020617]/70 text-xl font-black text-cyan-300 shadow-xl shadow-black/20">
                      {tech.icon}
                    </span>

                    <span className="rounded-full border border-yellow-400/20 bg-yellow-400/10 px-3 py-1 text-xs font-black text-yellow-300">
                      {tech.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-[var(--text)]">
                    {tech.name}
                  </h3>

                  <p className="mt-2 text-sm font-bold text-cyan-300">
                    {tech.level}
                  </p>

                  <p className="mt-4 min-h-[72px] text-sm leading-6 text-slate-400">
                    {tech.desc}
                  </p>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                    <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">
                      Used In
                    </p>
                    <p className="mt-2 text-sm font-bold text-slate-300">
                      {tech.projects}
                    </p>
                  </div>

                  <p className="mt-5 inline-flex items-center gap-2 text-sm font-black text-cyan-300">
                    View details <ArrowRight size={15} />
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Frontend Focus",
              desc: "Modern UI, responsive design, animation, and clean component structure.",
              icon: MonitorCog,
            },
            {
              title: "Full Stack Learning",
              desc: "Growing backend skills with Node.js, Express.js, MongoDB, and APIs.",
              icon: Server,
            },
            {
              title: "Deployment Ready",
              desc: "Projects are built with GitHub + Vercel workflow for live demos.",
              icon: Globe2,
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
              aria-label="Close tech modal"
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
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-2xl font-black text-cyan-300">
                  {selected.icon}
                </span>

                <div>
                  <p className="mb-2 text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">
                    {selected.category} Technology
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
                  <Code2 className="mb-4 text-cyan-300" />
                  <h3 className="text-lg font-black text-white">Level</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {selected.level}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <Wrench className="mb-4 text-cyan-300" />
                  <h3 className="text-lg font-black text-white">Experience</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {selected.experience}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <Database className="mb-4 text-cyan-300" />
                  <h3 className="text-lg font-black text-white">Projects</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">
                    {selected.projects}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {selected.points.map((point, index) => (
                  <div
                    key={point}
                    className="rounded-3xl border border-white/10 bg-white/[0.04] p-5"
                  >
                    <CheckCircle2 className="mb-4 text-cyan-300" />
                    <h3 className="text-lg font-black text-white">
                      Usage {index + 1}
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
                      Want a project using {selected.name}?
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      I can build modern websites, dashboards, and portfolio
                      systems using this technology.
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