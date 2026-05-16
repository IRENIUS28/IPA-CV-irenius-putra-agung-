import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { GraduationCap, Users, Lightbulb, MessagesSquare } from "lucide-react";

const traits = [
  { icon: Lightbulb, label: "Creativity", desc: "Turning ideas into engaging digital experiences." },
  { icon: Users, label: "Teamwork", desc: "Collaborating across disciplines and roles." },
  { icon: MessagesSquare, label: "Communication", desc: "Clear, empathetic, and audience-aware." },
  { icon: GraduationCap, label: "Adaptability", desc: "Learning fast, shipping faster." },
];

const stats = [
  { value: 20, suffix: "+", label: "Projects shipped" },
  { value: 15, suffix: "+", label: "Events organized" },
  { value: 11, suffix: "", label: "Core skills" },
  { value: 3, suffix: " yrs", label: "Leadership" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const c = animate(mv, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.floor(v).toString() + suffix;
      },
    });
    return () => c.stop();
  }, [inView, mv, to, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-brand-purple mb-3">About me</p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Bridging <span className="text-gradient">tech & media</span> with curiosity and craft.
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">
              I'm a fresh graduate from the Informatics program at Universitas AMIKOM Yogyakarta.
              My journey has been shaped by hands-on engineering and meaningful leadership — from
              chairing EXPO AMIKOM 2025 to coordinating events for the Student Senate and assisting
              practicums.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              I love sitting at the intersection of code, design, and storytelling — exactly where
              modern media companies like Trans7 invent the future of broadcasting and digital
              content.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-2xl p-4">
                  <div className="font-display text-2xl md:text-3xl font-bold text-gradient">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {traits.map((t, i) => (
              <motion.div
                key={t.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="gradient-border rounded-2xl p-6 shadow-card hover:-translate-y-1 transition-transform"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
                  <t.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold">{t.label}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
