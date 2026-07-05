import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { Section } from "./Section";

const responsibilities = [
  "Developed responsive web applications",
  "Worked on frontend and backend integration",
  "Implemented responsive user interfaces",
  "Collaborated with team members",
  "Participated in debugging and testing",
  "Improved application performance",
  "Followed software development best practices",
];

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          Building in the <span className="gradient-text">real world</span>
        </>
      }
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass relative overflow-hidden rounded-3xl p-8 sm:p-10"
        >
          <div className="from-primary/20 via-accent/10 absolute -right-32 -top-32 h-72 w-72 rounded-full bg-gradient-to-br to-transparent blur-3xl" />

          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="from-primary to-secondary text-primary-foreground grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br shadow-lg">
                <Briefcase size={22} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-2xl font-bold">Full Stack Developer Intern</h3>
                <p className="text-primary mt-1 text-base font-semibold">VIPS Tech</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} /> Chennai, Tamil Nadu, India
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} /> Internship
                  </span>
                </div>
              </div>
            </div>
            <span className="glass rounded-full px-3 py-1 text-xs font-semibold text-emerald-300">
              Recent
            </span>
          </div>

          <div className="relative mt-8 grid gap-3 sm:grid-cols-2">
            {responsibilities.map((r, i) => (
              <motion.div
                key={r}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 rounded-xl p-3 hover:bg-white/5"
              >
                <CheckCircle2 className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                <span className="text-sm text-muted-foreground">{r}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}