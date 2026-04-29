"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  X,
} from "lucide-react";

const categories = ["All", "Agency", "SaaS", "CRM", "Portfolio", "Client"];

const projects = [
  {
    name: "Growpep Agency",
    category: "Agency",
    badge: "Lead Generation",
    imageSrc: "/projects/growpep-agency.jpg",
    description: "Ultra-premium agency website for services & lead generation.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    live: "https://growpep-agency.vercel.app/",
    github: "https://github.com/jaforsheikh/growpep-agency",
  },
  {
    name: "ReviewPilot",
    category: "SaaS",
    badge: "AI SaaS",
    imageSrc: "/projects/reviewpilot.jpg",
    description: "AI-powered reputation management SaaS platform.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    live: "https://reviewpilot-bice.vercel.app/",
    github: "https://github.com/jaforsheikh/reviewpilot",
  },
  {
    name: "ClientFlow",
    category: "CRM",
    badge: "Dashboard",
    imageSrc: "/projects/clientflow.jpg",
    description: "CRM dashboard for managing clients, leads, and deals.",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    live: "https://clientflow-smoky.vercel.app/",
    github: "https://github.com/jaforsheikh/clientflow",
  },
  {
    name: "Growpep",
    category: "Agency",
    badge: "Brand Website",
    imageSrc: "/projects/growpep.jpg",
    description: "Business growth-focused modern website.",
    tech: ["Next.js", "Tailwind"],
    live: "https://growpep.vercel.app/",
    github: "https://github.com/jaforsheikh/growpep",
  },
  {
    name: "Simanto",
    category: "Client",
    badge: "Client Work",
    imageSrc: "/projects/simanto.jpg",
    description: "Client/personal project website.",
    tech: ["React", "Tailwind"],
    live: "https://simanto-3j4f.vercel.app/",
    github: "https://github.com/jaforsheikh/simanto",
  },
  {
    name: "My Portfolio",
    category: "Portfolio",
    badge: "Personal Brand",
    imageSrc: "/projects/my-portfolio.jpg",
    description: "Modern developer portfolio.",
    tech: ["Next.js", "Tailwind"],
    live: "https://my-portfolio-64uc.vercel.app/",
    github: "https://github.com/jaforsheikh/my-portfolio",
  },
];

export default function Projects() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState<any>(null);

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="py-24">
      <div className="container-custom">
        <h2 className="text-4xl font-black text-center mb-6">
          My Projects
        </h2>

        {/* Filter */}
        <div className="flex justify-center gap-3 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-bold border ${
                active === cat
                  ? "bg-blue-600 text-white"
                  : "border-white/10 text-slate-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {filtered.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="group rounded-3xl border border-white/10 overflow-hidden bg-white/[0.03]"
            >
              {/* Image */}
              <div
                onClick={() => setSelected(p)}
                className="relative h-56 cursor-pointer"
              >
                <Image
                  src={p.imageSrc}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-xs text-yellow-400 font-bold uppercase">
                  {p.badge}
                </p>

                <h3 className="text-xl font-black mt-1">{p.name}</h3>

                <p className="text-sm text-slate-400 mt-2">
                  {p.description}
                </p>

                <div className="flex gap-2 mt-3 flex-wrap">
                  {p.tech.map((t: string) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 bg-white/10 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelected(p)}
                  className="mt-4 text-blue-400 text-sm flex items-center gap-1"
                >
                  View details <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-[#020617] p-6 rounded-3xl max-w-xl w-full relative"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4"
              >
                <X />
              </button>

              <div className="relative h-64 mb-5">
                <Image
                  src={selected.imageSrc}
                  alt=""
                  fill
                  className="object-cover rounded-xl"
                />
              </div>

              <h3 className="text-2xl font-black">{selected.name}</h3>

              <p className="text-slate-400 mt-3">
                {selected.description}
              </p>

              <div className="flex gap-4 mt-6">
                <a
                  href={selected.live}
                  target="_blank"
                  className="px-4 py-2 bg-blue-600 rounded"
                >
                  Live
                </a>

                <a
                  href={selected.github}
                  target="_blank"
                  className="px-4 py-2 border border-white/10 rounded"
                >
                  GitHub
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
