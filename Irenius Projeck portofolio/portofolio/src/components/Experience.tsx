import { motion } from "framer-motion";
import { Briefcase, Award, Users, Calendar } from "lucide-react";

const timeline = [
  {
    icon: Briefcase,
    title: "Assistant Practicum",
    org: "Universitas AMIKOM Yogyakarta",
    period: "2023 — 2024",
    desc: "Mentored students through programming and database practicums; built lab materials and graded assessments.",
  },
  {
    icon: Award,
    title: "Chairman of EXPO AMIKOM 2025",
    org: "AMIKOM University",
    period: "2025",
    desc: "Led the cross-faculty exhibition — managing 30+ committee members, sponsors, and a full-day production schedule.",
  },
  {
    icon: Users,
    title: "Student Senate Leadership",
    org: "Faculty of Computer Science",
    period: "2023 — 2024",
    desc: "Coordinated student programs, represented student interests, and built collaboration between campus communities.",
  },
  {
    icon: Calendar,
    title: "Event Coordinator",
    org: "Various Campus Events",
    period: "2022 — 2025",
    desc: "Designed and executed multiple campus events — from workshops and competitions to large-scale seminars.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-brand-purple mb-3">Experience</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
            A <span className="text-gradient">journey</span> of leadership & craft.
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-purple/60 via-brand-blue/40 to-transparent" />

          <div className="space-y-10">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`relative grid sm:grid-cols-2 gap-4 ${isLeft ? "" : "sm:[&>*:first-child]:order-2"}`}
                >
                  <div className={`pl-12 sm:pl-0 ${isLeft ? "sm:pr-12 sm:text-right" : "sm:pl-12"}`}>
                    <div className="gradient-border rounded-2xl p-6 shadow-card hover:-translate-y-1 transition">
                      <div className={`flex items-center gap-3 ${isLeft ? "sm:justify-end" : ""}`}>
                        <span className="text-xs uppercase tracking-wider text-brand-purple">{item.period}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-semibold">{item.title}</h3>
                      <div className="text-sm text-muted-foreground">{item.org}</div>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  <div className="hidden sm:block" />
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-6 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-brand text-primary-foreground shadow-glow ring-4 ring-background">
                    <item.icon className="h-4 w-4" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
