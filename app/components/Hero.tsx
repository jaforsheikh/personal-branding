"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Mail,
  MessageCircle,
  MousePointerClick,
  Sparkles,
  UserRound,
} from "lucide-react";

const stats = [
  { value: "6+", label: "Projects Built" },
  { value: "3+", label: "Live Apps" },
  { value: "2017", label: "Masters Completed" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden portfolio-bg pt-28"
    >
      <div className="container-custom grid min-h-[calc(100vh-112px)] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-300"
          >
            <Sparkles size={17} />
            Full Stack Web Developer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black leading-tight md:text-7xl"
          >
            Hi, I&apos;m{" "}
            <span className="gradient-text">J@far Shaikh</span>
            <br />
            I build premium digital experiences
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 max-w-xl text-lg text-slate-300"
          >
            I design and develop high-converting websites, dashboards, and
            portfolio systems with modern UI, smooth animations, and strong UX.
          </motion.p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="https://wa.me/8801716506412"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-black text-white shadow-xl transition hover:bg-blue-500"
            >
              Hire Me
              <ArrowRight className="transition group-hover:translate-x-1" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm font-black text-white hover:border-cyan-400 hover:text-cyan-300"
            >
              View Work <MousePointerClick />
            </a>
          </div>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-4">
            {stats.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card rounded-2xl p-4 text-center"
              >
                <h3 className="text-2xl font-black text-[var(--text)]">
                  {item.value}
                </h3>
                <p className="text-xs text-slate-400">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative flex justify-center"
        >
          <div className="absolute h-[300px] w-[300px] rounded-full bg-blue-500/30 blur-[120px]" />

          <div className="relative w-full max-w-[430px] rounded-[34px] p-7 glass-card">
            <div className="relative mx-auto h-[360px] w-[300px] overflow-hidden rounded-[26px] border border-white/10 md:h-[420px] md:w-[340px]">
              <Image
                src="/hero-main.jpg"
                alt="J@far Shaikh"
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="mt-5 text-center">
              <h2 className="text-xl font-black text-[var(--text)]">
                J@far Shaikh
              </h2>
              <p className="text-sm text-cyan-300">Full Stack Developer</p>
            </div>

            <div className="mt-6 space-y-3">
              {[
                [Code2, "Frontend", "Next.js, Tailwind, React"],
                [BriefcaseBusiness, "Projects", "6+ Live Projects"],
                [UserRound, "Qualification", "Masters in Economics"],
              ].map(([Icon, title, desc], index) => {
                const IconComp = Icon as React.ElementType;

                return (
                  <motion.div
                    key={index}
                    whileHover={{ x: 6 }}
                    className="flex gap-3 rounded-xl bg-white/[0.05] p-3"
                  >
                    <IconComp className="text-cyan-300" />
                    <div>
                      <h3 className="font-bold text-[var(--text)]">
                        {title as string}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {desc as string}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2">
              {[
                [Code2, "https://github.com/jaforsheikh"],
                [Mail, "mailto:jaforsheikh258@gmail.com"],
                [MessageCircle, "https://wa.me/8801716506412"],
              ].map(([Icon, link], index) => {
                const IconComp = Icon as React.ElementType;

                return (
                  <a
                    key={index}
                    href={link as string}
                    target={(link as string).startsWith("http") ? "_blank" : undefined}
                    rel={(link as string).startsWith("http") ? "noreferrer" : undefined}
                    className="flex h-10 items-center justify-center rounded-xl bg-white/[0.05] text-[var(--text)] transition hover:text-cyan-300"
                  >
                    <IconComp size={18} />
                  </a>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-yellow-400/20 bg-yellow-400/10 p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 shrink-0 text-yellow-300" />
                <p className="text-xs leading-6 text-slate-300">
                  Available for freelance websites, dashboards, landing pages,
                  and personal branding portfolio projects.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}