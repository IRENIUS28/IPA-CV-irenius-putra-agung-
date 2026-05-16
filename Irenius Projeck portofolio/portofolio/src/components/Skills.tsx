import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { name: "Laravel", level: 90, category: "Backend" },
  { name: "React.js", level: 88, category: "Frontend" },
  { name: "PHP", level: 90, category: "Backend" },
  { name: "Python", level: 78, category: "Language" },
  { name: "SQL", level: 85, category: "Database" },
  { name: "Java", level: 72, category: "Language" },
  { name: "Tailwind CSS", level: 92, category: "Frontend" },
  { name: "UI/UX Design", level: 86, category: "Design" },
  { name: "Figma", level: 90, category: "Design" },
  { name: "Canva", level: 88, category: "Design" },
  { name: "AI Tools", level: 84, category: "Productivity" },
];

function SkillBar({ name, level, category, index }: { name: string; level: number; category: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      className="glass rounded-xl p-5 hover:bg-foreground/[0.06] transition"
    >
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <div className="font-semibold">{name}</div>
          <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{category}</div>
        </div>
        <div className="font-display text-sm text-gradient font-bold tabular-nums">{level}%</div>
      </div>
      <div className="h-1.5 rounded-full bg-foreground/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: 0.2 + index * 0.04, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-brand"
        />
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-brand-purple mb-3">Skills</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
            The <span className="text-gradient">toolkit</span> I build with.
          </h2>
          <p className="mt-4 text-muted-foreground">
            A blend of engineering, design, and modern AI tools — used daily to ship clean,
            performant, and beautiful products.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((s, i) => (
            <SkillBar key={s.name} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
