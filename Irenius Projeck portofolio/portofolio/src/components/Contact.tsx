import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, MapPin, Send, Download } from "lucide-react";

const channels = [
  { icon: Mail, label: "Email", value: "agungtio350@gmail.com", href: "mailto:agungtio350@gmail.com" },
  { icon: Phone, label: "Phone", value: "+62 878-4215-2972", href: "tel:+6287842152972" },
  { icon: Github, label: "GitHub", value: "Irenius28", href: "https://github.com/Irenius28" },
  { icon: Linkedin, label: "LinkedIn", value: "Coming soon", href: "#" },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative gradient-border rounded-3xl p-8 md:p-14 overflow-hidden shadow-card"
        >
          <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-brand-purple/30 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-brand-blue/30 blur-3xl" />

          <div className="relative grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-brand-purple mb-3">Contact</p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Let's build <span className="text-gradient">something</span> together.
              </h2>
              <p className="mt-5 text-muted-foreground max-w-md">
                Open to opportunities in IT and Media — especially with teams crafting the next era
                of digital broadcasting. Reach out and let's talk.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-brand-purple" /> Yogyakarta, Indonesia
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="glass-strong rounded-2xl p-5 hover:bg-foreground/10 hover:-translate-y-1 transition-all group"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground shadow-glow">
                    <c.icon className="h-4 w-4" />
                  </div>
                  <div className="mt-4 text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                  <div className="mt-1 text-sm font-semibold break-all group-hover:text-gradient transition">{c.value}</div>
                </a>
              ))}
              <a
                href="mailto:agungtio350@gmail.com"
                className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-brand px-6 py-4 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition"
              >
                <Send className="h-4 w-4" /> Send me a message
              </a>
              <a
                href="/CV_Irenius_Putra_Agung.pdf"
                download
                className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-2xl glass-strong px-6 py-4 text-sm font-semibold hover:bg-foreground/10 hover:scale-[1.02] transition"
              >
                <Download className="h-4 w-4" /> Download CV / Resume
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
