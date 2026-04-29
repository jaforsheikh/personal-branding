"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  ExternalLink,
  Globe2,
  Layers3,
  Rocket,
  Sparkles,
  Target,
  X,
} from "lucide-react";

const categories = ["All", "Agency", "SaaS", "CRM", "Portfolio", "Client"];

const projects = [
  {
    name: "Growpep Agency",
    category: "Agency",
    type: "Ultra-Premium Agency Website",
    live: "https://growpep-agency.vercel.app/",
    github: "https://github.com/jaforsheikh/growpep-agency",
    badge: "Lead Generation",
    image: "GA",
    short:
      "A premium digital agency website built for trust, services, case studies, pricing, and client conversion.",
    problem:
      "Many agency websites look generic and fail to convert visitors into leads because they lack trust sections, clear service positioning, strong CTA, and interactive presentation.",
    solution:
      "I designed a premium agency website with animated hero, service cards, pricing, testimonials, case studies, FAQ, CTA, and professional footer to help businesses build trust and generate leads.",
    result:
      "This project works as a client-closing agency website and shows strong UI/UX, business positioning, responsive design, and premium animation skills.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    features: [
      "Animated hero section",
      "Interactive services",
      "Pricing plan details",
      "Case studies",
      "Testimonials",
      "FAQ accordion",
      "CTA + WhatsApp flow",
    ],
  },
  {
    name: "ReviewPilot",
    category: "SaaS",
    type: "AI Reputation Management SaaS",
    live: "https://reviewpilot-bice.vercel.app/",
    github: "https://github.com/jaforsheikh/reviewpilot",
    badge: "AI SaaS",
    image: "RP",
    short:
      "An AI-powered reputation management SaaS concept for reviews, business trust, and online brand improvement.",
    problem:
      "Businesses struggle to manage online reviews, understand customer sentiment, and respond professionally to negative feedback.",
    solution:
      "I built a SaaS-style product website and dashboard concept with AI analyzer, pricing, testimonials, auth pages, and business-focused features for reputation management.",
    result:
      "This project shows SaaS product thinking, auth UI, dashboard structure, AI-focused service positioning, and premium startup-style branding.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Auth"],
    features: [
      "AI analyzer section",
      "SaaS landing page",
      "Dashboard preview",
      "Login/Register",
      "MongoDB connection",
      "Pricing",
      "FAQ + CTA",
    ],
  },
  {
    name: "ClientFlow",
    category: "CRM",
    type: "CRM Dashboard Web App",
    live: "https://clientflow-smoky.vercel.app/",
    github: "https://github.com/jaforsheikh/clientflow",
    badge: "Dashboard",
    image: "CF",
    short:
      "A premium CRM dashboard for leads, clients, deals, tasks, reports, settings, and SaaS workflow.",
    problem:
      "Freelancers and small agencies often manage leads, clients, deals, tasks, and revenue in scattered tools, causing missed follow-ups and poor visibility.",
    solution:
      "I built a multi-page CRM dashboard with lead pipeline, clients page, deals tracking, task board, reports analytics, settings, login/register, and interactive modals.",
    result:
      "This project demonstrates dashboard architecture, interactive UI, dynamic state management, responsive sidebar, modals, filters, and real SaaS workflow thinking.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    features: [
      "CRM dashboard",
      "Lead pipeline",
      "Client profile modal",
      "Deal tracking",
      "Task board",
      "Reports analytics",
      "Settings + auth UI",
    ],
  },
  {
    name: "Growpep",
    category: "Agency",
    type: "Business Growth Website",
    live: "https://growpep.vercel.app/",
    github: "https://github.com/jaforsheikh/growpep",
    badge: "Brand Website",
    image: "GP",
    short:
      "A business-focused website for digital growth, services, and brand presentation.",
    problem:
      "Small brands need a clear website to explain services, build trust, and guide visitors toward contact.",
    solution:
      "I created a clean brand website structure with service-focused content, modern UI, sections, CTAs, and responsive layout.",
    result:
      "This project strengthens my portfolio with business website design, service positioning, and professional frontend development.",
    tech: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
    features: [
      "Modern sections",
      "Responsive layout",
      "Service blocks",
      "CTA structure",
      "Clean UI",
      "Brand-focused design",
    ],
  },
  {
    name: "Simanto",
    category: "Client",
    type: "Client / Personal Website",
    live: "https://simanto-3j4f.vercel.app/",
    github: "https://github.com/jaforsheikh/simanto",
    badge: "Client Work",
    image: "SM",
    short:
      "A client-style project showing layout, branding, responsiveness, and clean frontend implementation.",
    problem:
      "Client or personal websites need professional presentation, simple navigation, and clean responsive sections.",
    solution:
      "I built a responsive website with clean UI, structured content, modern layout, and deployment-ready setup.",
    result:
      "This project shows my ability to create client-facing websites and organize content into clean visual sections.",
    tech: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
    features: [
      "Client-style layout",
      "Responsive design",
      "Clean sections",
      "Modern UI",
      "Deployment ready",
    ],
  },
  {
    name: "My Portfolio",
    category: "Portfolio",
    type: "Developer Portfolio",
    live: "https://my-portfolio-64uc.vercel.app/",
    github: "https://github.com/jaforsheikh/my-portfolio",
    badge: "Personal Brand",
    image: "MP",
    short:
      "A personal portfolio website showcasing developer identity, skills, projects, and contact information.",
    problem:
      "Developers need a strong portfolio to present skills, projects, contact links, and personal brand professionally.",
    solution:
      "I built a portfolio website with hero, project showcase, skills, contact, and responsive personal branding layout.",
    result:
      "This project shows my early portfolio direction and works as a foundation for my upgraded personal branding website.",
    tech: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
    features: [
      "Hero section",
      "Skills showcase",
      "Projects section",
      "Contact links",
      "Responsive layout",
      "Personal branding",
    ],
  },
];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);

  const filteredProjects = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((project) => project.category === active);
  }, [active]);

  return (
    <section id="projects" className="relative overflow-hidden py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-300"
          >
            <BriefcaseBusiness size={17} />
            Projects
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black tracking-tight text-[var(--text)] md:text-6xl"
          >
            6 portfolio projects built with{" "}
            <span className="gradient-text">real business purpose</span>
          </motion.h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Click any project card to view the full case study: problem,
            solution, features, technology, result, live demo, and GitHub code.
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
          className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.button
                layout
                key={project.name}
                type="button"
                onClick={() => setSelected(project)}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.96 }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.04] p-5 text-left transition hover:border-cyan-400/40 hover:bg-cyan-400/[0.06]"
              >
                <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl opacity-0 transition group-hover:opacity-100" />

                <div className="relative z-10">
                  <div className="flex h-48 items-center justify-center rounded-[26px] border border-white/10 bg-gradient-to-br from-blue-600/30 via-cyan-400/10 to-yellow-400/10">
                    <span className="text-6xl font-black text-white">
                      {project.image}
                    </span>
                  </div>

                  <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                      <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-yellow-300">
                        {project.badge}
                      </p>
                      <h3 className="text-2xl font-black text-[var(--text)]">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-sm font-bold text-cyan-300">
                        {project.type}
                      </p>
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-black text-slate-300">
                      {project.category}
                    </span>
                  </div>

                  <p className="mt-4 min-h-[84px] text-sm leading-7 text-slate-400">
                    {project.short}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs font-black text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-6 inline-flex items-center gap-2 text-sm font-black text-cyan-300">
                    View case study <ArrowRight size={15} />
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "SaaS Thinking",
              desc: "Projects include dashboards, auth UI, reports, settings, and product workflow.",
              icon: Layers3,
            },
            {
              title: "Client Value",
              desc: "Each project is designed around real business problems and conversion.",
              icon: Target,
            },
            {
              title: "Live Deployment",
              desc: "Projects are deployed on Vercel with GitHub repositories available.",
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
              aria-label="Close project modal"
            />

            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.96 }}
              className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-[34px] border border-cyan-400/25 bg-[#020617] p-6 shadow-2xl shadow-cyan-400/10 md:p-8"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white hover:bg-red-500/20"
              >
                <X size={20} />
              </button>

              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <div className="flex h-64 items-center justify-center rounded-[30px] border border-white/10 bg-gradient-to-br from-blue-600/30 via-cyan-400/10 to-yellow-400/10">
                    <span className="text-7xl font-black text-white">
                      {selected.image}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <a
                      href={selected.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-4 text-sm font-black text-white hover:bg-blue-500"
                    >
                      Live Demo <ExternalLink size={17} />
                    </a>

                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-sm font-black text-white hover:border-cyan-400 hover:text-cyan-300"
                    >
                      GitHub Code <Code2 size={17} />
                    </a>
                  </div>

                  <div className="mt-6 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-5">
                    <Rocket className="mb-4 text-cyan-300" />
                    <h3 className="text-xl font-black text-white">
                      Portfolio Power
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {selected.result}
                    </p>
                  </div>
                </div>

                <div className="pr-10">
                  <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-yellow-300">
                    {selected.category} • {selected.badge}
                  </p>

                  <h2 className="text-3xl font-black text-white md:text-5xl">
                    {selected.name}
                  </h2>

                  <p className="mt-2 text-lg font-bold text-cyan-300">
                    {selected.type}
                  </p>

                  <p className="mt-5 text-base leading-8 text-slate-300">
                    {selected.short}
                  </p>

                  <div className="mt-7 grid gap-5">
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                      <Target className="mb-4 text-cyan-300" />
                      <h3 className="text-xl font-black text-white">Problem</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-300">
                        {selected.problem}
                      </p>
                    </div>

                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                      <Sparkles className="mb-4 text-cyan-300" />
                      <h3 className="text-xl font-black text-white">
                        Solution
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-300">
                        {selected.solution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <Code2 className="mb-4 text-cyan-300" />
                  <h3 className="mb-5 text-xl font-black text-white">
                    Technology Stack
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {selected.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-black text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <CheckCircle2 className="mb-4 text-cyan-300" />
                  <h3 className="mb-5 text-xl font-black text-white">
                    Key Features
                  </h3>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {selected.features.map((feature) => (
                      <p
                        key={feature}
                        className="flex gap-2 rounded-2xl border border-white/10 bg-[#020617]/70 p-4 text-sm leading-6 text-slate-300"
                      >
                        <CheckCircle2
                          size={18}
                          className="mt-0.5 shrink-0 text-cyan-300"
                        />
                        {feature}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 rounded-3xl border border-yellow-400/20 bg-yellow-400/10 p-5">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div>
                    <h3 className="text-xl font-black text-white">
                      Want a similar project?
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      I can build premium websites, SaaS dashboards, agency
                      landing pages, and portfolio systems.
                    </p>
                  </div>

                  <a
                    href="https://wa.me/8801716506412"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-black text-white hover:bg-blue-500"
                  >
                    Hire Me <ArrowRight size={17} />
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