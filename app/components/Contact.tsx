"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";

const contactCards = [
  {
    title: "Email",
    value: "jaforsheikh258@gmail.com",
    href: "mailto:jaforsheikh258@gmail.com",
    icon: Mail,
  },
  {
    title: "WhatsApp",
    value: "+8801716506412",
    href: "https://wa.me/8801716506412",
    icon: MessageCircle,
  },
  {
    title: "Location",
    value: "Bangladesh • Global Clients",
    href: "#",
    icon: MapPin,
  },
];

const quickMessages = [
  "I need a portfolio website",
  "I need a business website",
  "I need a SaaS dashboard",
  "I want to hire you for a project",
];

export default function Contact() {
  const [toast, setToast] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(quickMessages[0]);

  function showToast(message: string) {
    setToast(message);
    setTimeout(() => setToast(""), 2600);
  }

  function handleCopy(text: string) {
    navigator.clipboard.writeText(text);
    showToast("Copied successfully!");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    showToast("Message prepared successfully!");

    const whatsappText = encodeURIComponent(
      `Hi J@far Shaikh, ${selectedMessage}. I want to discuss a project.`
    );

    window.open(`https://wa.me/8801716506412?text=${whatsappText}`, "_blank");
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <div className="container-custom">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-bold text-cyan-300"
          >
            <Send size={17} />
            Contact Me
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-black tracking-tight text-[var(--text)] md:text-6xl"
          >
            Let&apos;s build something{" "}
            <span className="gradient-text">premium together</span>
          </motion.h2>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Contact me for portfolio websites, business websites, SaaS
            dashboards, landing pages, and client-winning digital experiences.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            {contactCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ x: 8 }}
                  className="glass-card rounded-[28px] p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex gap-4">
                      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                        <Icon size={24} />
                      </span>

                      <div>
                        <h3 className="text-xl font-black text-[var(--text)]">
                          {card.title}
                        </h3>

                        <a
                          href={card.href}
                          target={card.href.startsWith("http") ? "_blank" : undefined}
                          rel={card.href.startsWith("http") ? "noreferrer" : undefined}
                          className="mt-1 block text-sm font-semibold text-slate-400 hover:text-cyan-300"
                        >
                          {card.value}
                        </a>
                      </div>
                    </div>

                    {card.title !== "Location" && (
                      <button
                        onClick={() => handleCopy(card.value)}
                        className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
                      >
                        <Copy size={18} />
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}

            <div className="glass-card rounded-[28px] p-6">
              <h3 className="text-2xl font-black text-[var(--text)]">
                Freelance Profiles
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                You can also hire me through Fiverr or Upwork for professional
                website and dashboard projects.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a
                  href="https://www.fiverr.com/users/jafarsheikh/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-green-600 px-5 py-3 text-sm font-black text-white transition hover:bg-green-500"
                >
                  Hire on Fiverr <BriefcaseBusiness size={17} />
                </a>

                <a
                  href="https://www.upwork.com/freelancers/~013bed4716411f1e60"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-black text-white transition hover:bg-blue-500"
                >
                  View Upwork <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[34px] p-6 md:p-8"
          >
            <div className="mb-7">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-yellow-400/25 bg-yellow-400/10 px-4 py-2 text-sm font-bold text-yellow-300">
                <Sparkles size={16} />
                Quick Project Inquiry
              </span>

              <h3 className="text-3xl font-black text-[var(--text)]">
                Tell me what you need
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                Select a quick message and submit. It will open WhatsApp with a
                ready project message.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-black text-[var(--text)]">
                  Your Name
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                  <UserRound size={18} className="text-cyan-300" />
                  <input
                    required
                    placeholder="Your name"
                    className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-black text-[var(--text)]">
                  Email
                </label>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                  <Mail size={18} className="text-cyan-300" />
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="w-full bg-transparent text-sm text-[var(--text)] outline-none placeholder:text-slate-500"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-black text-[var(--text)]">
                Quick Message
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                {quickMessages.map((message) => (
                  <button
                    key={message}
                    type="button"
                    onClick={() => setSelectedMessage(message)}
                    className={`rounded-2xl border p-4 text-left text-sm font-bold transition ${
                      selectedMessage === message
                        ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                        : "border-white/10 bg-white/[0.04] text-slate-400 hover:text-[var(--text)]"
                    }`}
                  >
                    {message}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-black text-[var(--text)]">
                Project Details
              </label>

              <textarea
                rows={5}
                placeholder="Write short project details..."
                className="w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm text-[var(--text)] outline-none placeholder:text-slate-500"
              />
            </div>

            <button
              type="submit"
              className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-black text-white shadow-xl shadow-blue-600/25 transition hover:bg-blue-500"
            >
              Send via WhatsApp
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </button>
          </motion.form>
        </div>
      </div>

      <a
        href="https://wa.me/8801716506412"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl shadow-green-500/30 transition hover:scale-110"
        aria-label="WhatsApp"
      >
        <MessageCircle size={25} />
      </a>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            className="fixed bottom-24 right-6 z-[9999] w-[calc(100%-48px)] max-w-sm rounded-3xl border border-cyan-400/30 bg-[#020617] p-5 shadow-2xl shadow-cyan-400/10"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 shrink-0 text-cyan-300" />
              <div className="flex-1">
                <h3 className="font-black text-white">Success</h3>
                <p className="mt-1 text-sm text-slate-300">{toast}</p>
              </div>

              <button
                onClick={() => setToast("")}
                className="text-slate-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}