import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar } from "lucide-react";
import { Section } from "./Section";

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={
        <>
          Foundation in <span className="gradient-text">Computer Science</span>
        </>
      }
    >
      <div className="relative mx-auto max-w-4xl">
        <div className="from-primary via-accent to-secondary absolute left-6 top-2 bottom-2 w-[2px] bg-gradient-to-b md:left-1/2 md:-translate-x-1/2" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative flex items-start gap-6 md:justify-center"
        >
          <div className="from-primary to-secondary text-primary-foreground glow-primary relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br shadow-2xl md:absolute md:left-1/2 md:-translate-x-1/2">
            <GraduationCap size={22} />
          </div>

          <div className="glass hover:border-primary/40 group relative flex-1 overflow-hidden rounded-3xl p-7 transition-colors md:ml-auto md:w-1/2 md:max-w-md">
            <div className="from-primary/20 to-accent/10 absolute -right-24 -top-24 h-56 w-56 rounded-full bg-gradient-to-br blur-3xl" />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="glass rounded-full px-3 py-1 text-xs font-semibold text-primary">
                  <Calendar className="mr-1 inline h-3 w-3" />
                  2024 – 2028
                </span>
                <span className="glass inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-emerald-300">
                  <Award className="h-3 w-3" /> CGPA 8.50/10
                </span>
              </div>
              <h3 className="font-display mt-4 text-2xl font-bold">
                RMK Engineering College
              </h3>
              <p className="text-primary mt-1 text-sm font-semibold">
                Bachelor of Engineering
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Computer Science and Engineering
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Building a strong foundation in algorithms, systems, and modern
                software engineering — while shipping side projects and internships
                to apply what I learn.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}