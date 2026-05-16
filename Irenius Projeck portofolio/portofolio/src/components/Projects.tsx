import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "KINERJA Website",
    desc: "Organization performance evaluation system to track member KPIs, event metrics, and program impact in real time.",
    tech: ["Laravel", "MySQL", "Tailwind", "Chart.js"],
    accent: "from-brand-purple to-brand-blue",
    tag: "Featured",
  },
  {
    title: "Laravel Web Applications",
    desc: "A collection of full-stack Laravel apps for academic and organizational workflows — auth, dashboards, and admin panels.",
    tech: ["Laravel", "PHP", "Blade", "SQL"],
    accent: "from-fuchsia-500 to-brand-purple",
  },
  {
    title: "React.js Dashboards",
    desc: "Modern, data-rich admin dashboards with responsive layouts, charts, and smooth UI interactions.",
    tech: ["React", "Tailwind", "Recharts", "TypeScript"],
    accent: "from-brand-blue to-cyan-400",
  },
  {
    title: "UI/UX Design Projects",
    desc: "End-to-end product design — research, wireframes, prototypes, and design systems crafted in Figma.",
    tech: ["Figma", "Design System", "Prototyping"],
    accent: "from-pink-500 to-brand-purple",
  },
  {
    title: "Android Applications",
    desc: "Native and hybrid Android apps focused on clean architecture and clear, accessible UI flows.",
    tech: ["Java", "Android SDK", "SQLite"],
    accent: "from-emerald-400 to-brand-blue",
  },
  {
    title: "Media Tech Experiments",
    desc: "Side experiments exploring AI-assisted content workflows, generative tooling, and creative automation.",
    tech: ["Python", "AI Tools", "Canva"],
    accent: "from-amber-400 to-pink-500",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-brand-purple mb-3">Projects</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
              Selected <span className="text-gradient">work</span>.
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-sm">
            From organizational systems to creative interfaces — each project reflects how I think
            in code and design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative gradient-border rounded-2xl overflow-hidden shadow-card hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className={`relative h-40 bg-gradient-to-br ${p.accent} overflow-hidden`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,oklch(1_0_0/0.25),transparent_60%)]" />
                <div className="absolute inset-0 opacity-30 mix-blend-overlay bg-[linear-gradient(to_right,transparent_49%,oklch(1_0_0/0.4)_50%,transparent_51%)] bg-[length:24px_24px]" />
                {p.tag && (
                  <span className="absolute top-3 left-3 glass-strong text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {p.tag}
                  </span>
                )}
                <div className="absolute bottom-3 right-3 font-display text-5xl font-bold text-white/20">
                  0{i + 1}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold group-hover:text-gradient transition">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[10px] uppercase tracking-wider rounded-full px-2.5 py-1 bg-foreground/5 text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-brand px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:scale-105 transition">
                    <ExternalLink className="h-3.5 w-3.5" /> Demo
                  </a>
                  <a href="https://github.com/Irenius28" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg glass px-3 py-1.5 text-xs font-semibold hover:bg-foreground/10 transition">
                    <Github className="h-3.5 w-3.5" /> GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
