import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Code2, Globe, Database, Layout, Brain, Layers, GraduationCap, Rocket } from "lucide-react";
import { Section, Reveal } from "./Section";

const passions = [
  { icon: Code2, label: "Software Development" },
  { icon: Globe, label: "Web Development" },
  { icon: Layers, label: "Backend Development" },
  { icon: Layout, label: "Frontend Development" },
  { icon: Brain, label: "Problem Solving" },
  { icon: Database, label: "Database Design" },
  { icon: GraduationCap, label: "Learning New Tech" },
  { icon: Rocket, label: "Real World Apps" },
];

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(eased * end);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end]);
  const formatted = end % 1 === 0 ? Math.round(value).toString() : value.toFixed(2);
  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

const stats = [
  { value: 8.5, suffix: "", label: "CGPA" },
  { value: 15, suffix: "+", label: "Technologies" },
  { value: 3, suffix: "+", label: "Projects Built" },
  { value: 2028, suffix: "", label: "Graduating" },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title={
        <>
          Curious builder,{" "}
          <span className="gradient-text">relentless learner.</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-5">
        <Reveal>
          <div className="glass lg:col-span-2 relative overflow-hidden rounded-3xl p-8">
            <div className="from-primary/20 to-accent/10 absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br blur-3xl" />
            <div className="relative">
              <div className="from-primary to-secondary text-primary-foreground mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br text-2xl font-bold shadow-xl">
                SP
              </div>
              <h3 className="font-display text-2xl font-bold">Sai Pradhab M</h3>
              <p className="text-primary mt-1 text-sm font-medium">
                CSE @ RMK Engineering College
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                I'm a Computer Science Engineering undergraduate driven by an obsession
                with building things that work beautifully. From polished frontend
                interfaces to reliable backend systems, I love every layer of the stack.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                I care deeply about clean architecture, thoughtful UX, and turning
                complex problems into simple, elegant solutions — the kind of work
                shipped by the engineering teams I look up to.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-3">
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="glass rounded-2xl p-4 text-center">
                  <div className="font-display gradient-text text-3xl font-bold">
                    <Counter end={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <h4 className="font-display mt-8 mb-4 text-lg font-semibold">
              What I'm passionate about
            </h4>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {passions.map((p, i) => (
                <motion.div
                  key={p.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="glass hover:border-primary/40 group flex flex-col items-center gap-2 rounded-2xl p-4 text-center transition-colors"
                >
                  <div className="from-primary/20 to-accent/20 text-primary group-hover:text-accent grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br transition-colors">
                    <p.icon size={20} />
                  </div>
                  <span className="text-xs font-medium text-foreground/90">{p.label}</span>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}