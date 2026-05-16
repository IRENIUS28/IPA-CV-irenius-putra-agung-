import { Github, Linkedin, Mail, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-border mt-10">
      <div className="container mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <div className="font-display text-lg font-bold">
              <span className="text-gradient">Irenius Putra Agung</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              © {new Date().getFullYear()} — Crafted with passion in Yogyakarta.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {[
              { i: Github, h: "https://github.com/Irenius28", l: "GitHub" },
              { i: Linkedin, h: "#", l: "LinkedIn" },
              { i: Mail, h: "mailto:agungtio350@gmail.com", l: "Email" },
              { i: Instagram, h: "#", l: "Instagram" },
            ].map((s) => (
              <a
                key={s.l}
                href={s.h}
                aria-label={s.l}
                target={s.h.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl glass hover:bg-foreground/10 hover:-translate-y-0.5 transition"
              >
                <s.i className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
