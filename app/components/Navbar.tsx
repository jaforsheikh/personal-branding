"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Home,
  Mail,
  Menu,
  Moon,
  Sparkles,
  Sun,
  UserRound,
  X,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: UserRound },
  { label: "Tech", href: "#tech", icon: Code2 },
  { label: "Skills", href: "#skills", icon: Sparkles },
  { label: "Qualification", href: "#qualification", icon: GraduationCap },
  { label: "Projects", href: "#projects", icon: BriefcaseBusiness },
  { label: "Contact", href: "#contact", icon: Mail },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
      document.documentElement.classList.add("light");
      setLight(true);
    }
  }, []);

  function toggleTheme() {
    const next = !light;
    setLight(next);

    if (next) {
      document.documentElement.classList.add("light");
      localStorage.setItem("portfolio-theme", "light");
    } else {
      document.documentElement.classList.remove("light");
      localStorage.setItem("portfolio-theme", "dark");
    }
  }

  return (
    <>
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[var(--bg)]/75 backdrop-blur-xl">
        <div className="container-custom flex h-20 items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-black text-white shadow-xl shadow-blue-600/30">
              J@
            </span>

            <span className="text-xl font-black tracking-tight text-[var(--text)]">
              J@far <span className="text-cyan-400">Shaikh</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="group relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-slate-400 transition hover:bg-white/[0.06] hover:text-cyan-300"
                >
                  <Icon size={16} />
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-[var(--text)] transition hover:border-cyan-400/40 hover:text-cyan-300"
              aria-label="Toggle theme"
            >
              {light ? <Moon size={19} /> : <Sun size={19} />}
            </button>

            <a
              href="https://wa.me/8801716506412"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-xl shadow-blue-600/25 transition hover:bg-blue-500 md:flex"
            >
              Hire Me
              <ArrowRight size={16} />
            </a>

            <button
              onClick={() => setOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-[var(--text)] lg:hidden"
              aria-label="Open menu"
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[9999] bg-black/70 backdrop-blur-md lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute inset-0"
              aria-label="Close menu overlay"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 220, damping: 28 }}
              className="absolute right-0 top-0 h-full w-[86%] max-w-sm border-l border-white/10 bg-[var(--bg)] p-5"
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-lg font-black text-white">
                    J@
                  </span>

                  <span className="text-lg font-black text-[var(--text)]">
                    J@far <span className="text-cyan-400">Shaikh</span>
                  </span>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 text-[var(--text)]"
                >
                  <X />
                </button>
              </div>

              <div className="space-y-2">
                {navLinks.map((link, index) => {
                  const Icon = link.icon;

                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-sm font-black text-[var(--text)]"
                    >
                      <Icon size={18} className="text-cyan-300" />
                      {link.label}
                    </motion.a>
                  );
                })}
              </div>

              <div className="mt-8 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-5">
                <h3 className="text-xl font-black text-[var(--text)]">
                  Ready to build?
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                  Let’s create a premium website, dashboard, or portfolio for
                  your business.
                </p>

                <a
                  href="https://wa.me/8801716506412"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-black text-white"
                >
                  WhatsApp Me <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}