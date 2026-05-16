import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Github, Linkedin, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs text-muted-foreground mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-brand-purple" />
              <span>Available for opportunities · Trans7 IT & Media</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]"
            >
              Hi, I'm <span className="text-gradient">Irenius</span>
              <br />
              Putra Agung.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mt-5 text-base sm:text-lg text-muted-foreground max-w-xl"
            >
              Web Developer · UI/UX Enthusiast · Media Technology Explorer. A fresh graduate
              from Universitas AMIKOM Yogyakarta passionate about building digital products
              where technology meets storytelling.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:scale-[1.03] hover:shadow-[0_15px_45px_-10px_oklch(0.68_0.22_295/0.7)]"
              >
                View Portfolio
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl glass-strong px-6 py-3 text-sm font-semibold hover:bg-foreground/10 transition"
              >
                <Mail className="h-4 w-4" /> Contact Me
              </a>
              <a
                href="/CV_Irenius_Putra_Agung.pdf"
                download
                className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-10 flex items-center gap-4 text-muted-foreground"
            >
              <a href="https://github.com/Irenius28" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-foreground transition"><Github className="h-5 w-5" /></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-foreground transition"><Linkedin className="h-5 w-5" /></a>
              <a href="mailto:agungtio350@gmail.com" aria-label="Email" className="hover:text-foreground transition"><Mail className="h-5 w-5" /></a>
              <span className="h-px flex-1 bg-border max-w-32" />
              <span className="text-xs">Yogyakarta, ID</span>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md aspect-square"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-brand opacity-30 blur-3xl animate-blob" />
            <div className="absolute inset-6 rounded-[2.5rem] glass-strong overflow-hidden shadow-card">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(0.68_0.22_295/0.4),transparent_60%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,oklch(0.65_0.2_250/0.35),transparent_60%)]" />
              <div className="relative h-full w-full flex flex-col items-center justify-center p-8 text-center">
                <div className="text-7xl font-display font-bold text-gradient">IPA</div>
                <div className="mt-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">Irenius Putra Agung</div>
                <div className="mt-6 grid grid-cols-3 gap-3 w-full">
                  {["React", "Laravel", "Figma", "Python", "PHP", "AI"].map((s) => (
                    <div key={s} className="glass rounded-lg py-2 text-[10px] uppercase tracking-wider">
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-2 -right-2 glass-strong rounded-2xl px-4 py-3 shadow-glow"
            >
              <div className="text-xs text-muted-foreground">Status</div>
              <div className="text-sm font-semibold flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to work
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-2 -left-2 glass-strong rounded-2xl px-4 py-3"
            >
              <div className="text-xs text-muted-foreground">Focus</div>
              <div className="text-sm font-semibold">Media Tech</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
