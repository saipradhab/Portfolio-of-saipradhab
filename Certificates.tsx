import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { Section } from "./Section";

const certificates = [
  { title: "Full Stack Web Development", issuer: "Coming Soon", year: "2025", hue: 285 },
  { title: "Java Programming", issuer: "Coming Soon", year: "2025", hue: 200 },
  { title: "Python for Data Science", issuer: "Coming Soon", year: "2025", hue: 340 },
  { title: "SQL & Database Design", issuer: "Coming Soon", year: "2024", hue: 90 },
  { title: "Frontend Development", issuer: "Coming Soon", year: "2025", hue: 25 },
  { title: "Problem Solving", issuer: "Coming Soon", year: "2024", hue: 260 },
];

export function Certificates() {
  return (
    <Section
      id="certificates"
      eyebrow="Certifications"
      title={
        <>
          Continuously <span className="gradient-text">learning & certifying</span>
        </>
      }
      subtitle="Editable placeholders — swap in your official certification details anytime."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 30, rotateX: -10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            whileHover={{ y: -6, rotateX: 2 }}
            className="glass hover:border-primary/40 group relative overflow-hidden rounded-3xl p-6 transition-colors"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-30 blur-3xl transition-opacity group-hover:opacity-60"
              style={{
                background: `radial-gradient(circle, oklch(0.75 0.2 ${c.hue}), transparent 70%)`,
              }}
            />
            <div className="relative">
              <div
                className="mb-4 grid h-14 w-14 place-items-center rounded-2xl"
                style={{
                  background: `linear-gradient(135deg, oklch(0.7 0.2 ${c.hue} / 0.25), oklch(0.7 0.2 ${c.hue} / 0.1))`,
                  color: `oklch(0.85 0.15 ${c.hue})`,
                }}
              >
                <Award size={24} />
              </div>
              <div className="mb-2 flex items-center gap-2 text-xs">
                <span className="glass rounded-full px-2.5 py-0.5 font-semibold text-muted-foreground">
                  {c.year}
                </span>
                <span className="text-muted-foreground/70">Certification</span>
              </div>
              <h3 className="font-display text-lg font-bold leading-snug">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
              <button className="text-primary mt-4 inline-flex items-center gap-1 text-xs font-semibold opacity-70 transition-opacity group-hover:opacity-100">
                View credential <ExternalLink size={12} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}