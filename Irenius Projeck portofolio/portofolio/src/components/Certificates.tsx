import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certs = [
  { title: "Web Development Fundamentals", issuer: "Dicoding Indonesia", year: "2024" },
  { title: "UI/UX Design Principles", issuer: "Google / Coursera", year: "2024" },
  { title: "Laravel Best Practices", issuer: "Udemy", year: "2023" },
  { title: "Python for Data Analysis", issuer: "DataCamp", year: "2023" },
  { title: "React.js Developer", issuer: "Meta", year: "2024" },
  { title: "AI Tools for Productivity", issuer: "Workshop AMIKOM", year: "2025" },
];

export function Certificates() {
  return (
    <section id="certificates" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-brand-purple mb-3">Certificates</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
            Continuous <span className="text-gradient">learning</span>.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certs.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative gradient-border rounded-2xl p-6 shadow-card overflow-hidden hover:-translate-y-1 transition-all"
            >
              <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-gradient-brand opacity-20 blur-2xl group-hover:opacity-40 transition" />
              <div className="relative flex items-start gap-4">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-brand-purple">{c.year}</div>
                  <h3 className="mt-1 font-display text-base font-semibold leading-snug">{c.title}</h3>
                  <div className="mt-1 text-sm text-muted-foreground">{c.issuer}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
