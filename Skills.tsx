import { motion } from "framer-motion";
import { Code, Palette, Database, Wrench, Lightbulb } from "lucide-react";
import { Section } from "./Section";

const groups = [
  {
    icon: Code,
    title: "Programming",
    hue: 285,
    skills: [
      { name: "Java", level: 85 },
      { name: "Python", level: 80 },
      { name: "C", level: 78 },
      { name: "SQL", level: 82 },
    ],
  },
  {
    icon: Palette,
    title: "Frontend",
    hue: 340,
    skills: [
      { name: "HTML", level: 92 },
      { name: "CSS", level: 88 },
      { name: "JavaScript", level: 85 },
    ],
  },
  {
    icon: Database,
    title: "Database",
    hue: 200,
    skills: [
      { name: "MySQL", level: 84 },
      { name: "Oracle", level: 75 },
      { name: "SQLite", level: 82 },
    ],
  },
  {
    icon: Wrench,
    title: "Tools",
    hue: 90,
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 88 },
      { name: "VS Code", level: 92 },
      { name: "Eclipse", level: 78 },
    ],
  },
];

const concepts = [
  "Object Oriented Programming",
  "REST APIs",
  "Data Structures",
  "Algorithms",
  "Database Design",
  "API Integration",
  "Problem Solving",
  "Responsive Web Design",
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills & Stack"
      title={
        <>
          The tools that <span className="gradient-text">power my craft</span>
        </>
      }
      subtitle="A blend of languages, frameworks and concepts I use to ship reliable, maintainable software."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {groups.map((g, gi) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: gi * 0.1 }}
            className="glass hover:border-primary/30 group relative overflow-hidden rounded-3xl p-6 transition-colors"
          >
            <div
              className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-30 blur-3xl transition-opacity group-hover:opacity-50"
              style={{
                background: `radial-gradient(circle, oklch(0.7 0.2 ${g.hue}), transparent 70%)`,
              }}
            />
            <div className="relative">
              <div className="mb-5 flex items-center gap-3">
                <div
                  className="grid h-11 w-11 place-items-center rounded-xl"
                  style={{
                    background: `linear-gradient(135deg, oklch(0.7 0.2 ${g.hue} / 0.25), oklch(0.7 0.2 ${g.hue} / 0.1))`,
                    color: `oklch(0.85 0.15 ${g.hue})`,
                  }}
                >
                  <g.icon size={20} />
                </div>
                <h3 className="font-display text-xl font-semibold">{g.title}</h3>
              </div>
              <div className="space-y-4">
                {g.skills.map((s, i) => (
                  <div key={s.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-xs text-muted-foreground">{s.level}%</span>
                    </div>
                    <div className="bg-muted/40 h-2 overflow-hidden rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, delay: i * 0.1, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, oklch(0.75 0.18 ${g.hue}), oklch(0.8 0.18 ${(g.hue + 40) % 360}))`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass mt-8 rounded-3xl p-6"
      >
        <div className="mb-4 flex items-center gap-3">
          <div className="from-primary/25 to-accent/15 text-primary grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br">
            <Lightbulb size={20} />
          </div>
          <h3 className="font-display text-xl font-semibold">Concepts</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {concepts.map((c, i) => (
            <motion.span
              key={c}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ y: -2 }}
              className="glass hover:border-primary/50 rounded-full px-4 py-2 text-sm font-medium transition-colors"
            >
              {c}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}