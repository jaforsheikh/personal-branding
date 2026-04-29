"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Rocket,
  Sparkles,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Skills", href: "#skills" },
  { label: "Qualification", href: "#qualification" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const projectLinks = [
  { label: "Growpep Agency", href: "https://growpep-agency.vercel.app/" },
  { label: "ReviewPilot", href: "https://reviewpilot-bice.vercel.app/" },
  { label: "ClientFlow", href: "https://clientflow-smoky.vercel.app/" },
  { label: "Growpep", href: "https://growpep.vercel.app/" },
];

const freelanceLinks = [
  {
    label: "Fiverr Profile",
    href: "https://www.fiverr.com/users/jafarsheikh/",
  },
  {
    label: "Upwork Profile",
    href: "https://www.upwork.com/freelancers/~013bed4716411f1e60",
  },
  {
    label: "GitHub",
    href: "https://github.com/jaforsheikh",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[var(--bg)]">
      <div className="absolute left-[-10%] top-[-20%] h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] h-80 w-80 rounded-full bg-cyan-400/15 blur-[120px]" />

      <div className="container-custom relative z-10 py-16">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 rounded-[36px] border border-cyan-400/20 bg-cyan-400/10 p-6 md:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-4 py-2 text-sm font-bold text-yellow-300">
                <Sparkles size={16} />
                Ready to start?
              </span>

              <h2 className="text-3xl font-black text-[var(--text)] md:text-5xl">
                Need a premium website or dashboard?
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
                I can help you build personal portfolios, agency websites,
                landing pages, SaaS dashboards, CRM interfaces, and
                conversion-focused digital experiences.
              </p>
            </div>

            <a
              href="https://wa.me/8801716506412"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-black text-white shadow-xl shadow-blue-600/25 transition hover:bg-blue-500"
            >
              Start Project
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-lg font-black text-white shadow-xl shadow-blue-600/30">
                J@
              </span>

              <span className="text-2xl font-black text-[var(--text)]">
                J@far <span className="text-cyan-400">Shaikh</span>
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Full Stack Web Developer focused on premium websites, interactive
              portfolios, SaaS dashboards, CRM interfaces, and client-winning
              digital experiences.
            </p>

            <div className="mt-6 grid gap-3">
              <a
                href="mailto:jaforsheikh258@gmail.com"
                className="flex items-center gap-3 text-sm font-semibold text-slate-400 transition hover:text-cyan-300"
              >
                <Mail size={18} className="text-cyan-300" />
                jaforsheikh258@gmail.com
              </a>

              <a
                href="tel:+8801716506412"
                className="flex items-center gap-3 text-sm font-semibold text-slate-400 transition hover:text-cyan-300"
              >
                <Phone size={18} className="text-cyan-300" />
                +8801716506412
              </a>

              <p className="flex items-center gap-3 text-sm font-semibold text-slate-400">
                <MapPin size={18} className="text-cyan-300" />
                Bangladesh • Global Clients
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
          >
            <h3 className="mb-5 text-sm font-black uppercase tracking-[0.2em] text-[var(--text)]">
              Navigation
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:translate-x-1 hover:text-cyan-300"
                  >
                    <ArrowRight size={14} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="mb-5 text-sm font-black uppercase tracking-[0.2em] text-[var(--text)]">
              Projects
            </h3>

            <ul className="space-y-3">
              {projectLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:translate-x-1 hover:text-cyan-300"
                  >
                    <ExternalLink size={14} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <h3 className="mb-5 text-sm font-black uppercase tracking-[0.2em] text-[var(--text)]">
              Hire Me
            </h3>

            <div className="space-y-3">
              {freelanceLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-black text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <span className="inline-flex items-center gap-2">
                    <BriefcaseBusiness size={16} />
                    {link.label}
                  </span>
                  <ExternalLink size={14} />
                </a>
              ))}

              <a
                href="https://wa.me/8801716506412"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-green-600 px-4 py-3 text-sm font-black text-white transition hover:bg-green-500"
              >
                <MessageCircle size={17} />
                WhatsApp Me
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-5 border-t border-white/10 pt-8 md:grid-cols-3">
          {[
            {
              icon: Code2,
              title: "Modern Development",
              desc: "Next.js, React, TypeScript, Tailwind CSS.",
            },
            {
              icon: Rocket,
              title: "Business Focused",
              desc: "Built for trust, lead generation, and conversion.",
            },
            {
              icon: BriefcaseBusiness,
              title: "Freelance Ready",
              desc: "Available on Fiverr, Upwork, and direct projects.",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-white/10 bg-white/[0.04] p-5"
              >
                <Icon className="mb-4 text-cyan-300" />
                <h4 className="text-lg font-black text-[var(--text)]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="flex items-center gap-2 text-sm text-slate-500">
            © {new Date().getFullYear()} J@far Shaikh. Built with
            <Heart size={15} className="text-red-400" /> using Next.js.
          </p>

          <div className="flex flex-wrap gap-5 text-sm font-semibold">
            <a href="#home" className="text-slate-500 transition hover:text-cyan-300">
              Back to top
            </a>
            <a
              href="https://www.fiverr.com/users/jafarsheikh/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 transition hover:text-cyan-300"
            >
              Fiverr
            </a>
            <a
              href="https://www.upwork.com/freelancers/~013bed4716411f1e60"
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 transition hover:text-cyan-300"
            >
              Upwork
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}