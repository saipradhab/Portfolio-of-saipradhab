import { motion } from "framer-motion";
import { Trophy, Code2, Rocket, Star, Users, Target } from "lucide-react";
import { Section } from "./Section";

const achievements = [
  {
    icon: Trophy,
    title: "Consistent Academic Performer",
    desc: "Maintained an 8.50 CGPA across engineering coursework while balancing hands-on projects.",
    hue: 45,
  },
  {
    icon: Code2,
    title: "Full Stack Internship",
    desc: "Selected as Full Stack Developer Intern at VIPS Tech, shipping production features.",
    hue: 285,
  },
  {
    icon: Rocket,
    title: "3+ Real-World Projects",
    desc: "Designed, built and deployed multiple end-to-end applications across web and desktop.",
    hue: 200,
  },
  {
    icon: Star,
    title: "Open-Source Contributor",
    desc: "Actively pushing code and portfolio projects to GitHub, learning from real repositories.",
    hue: 340,
  },
  {
    icon: Users,
    title: "Team Collaboration",
    desc: "Worked with cross-functional teams on debugging, testing and performance tuning.",
    hue: 260,
  },
  {
    icon: Target,
    title: "Problem Solving Focus",
    desc: "Sharpening DSA and algorithmic thinking with a long-term aim at top-tier SWE roles.",
    hue: 160,
  },
];

export function Achievements() {
  return (
    <Section
      id="achievements"
      eyebrow="Achievements"
      title={
        <>
          Milestones on <span className="gradient-text">the journey</span>
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass hover:border-primary/40 group relative overflow-hidden rounded-3xl p-6 transition-colors"
          >
            <div
              className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full opacity-30 blur-3xl transition-opacity group-hover:opacity-60"
              style={{ background: `radial-gradient(circle, oklch(0.75 0.2 ${a.hue}), transparent 70%)` }}
            />
            <div className="relative">
              <div
                className="mb-4 grid h-12 w-12 place-items-center rounded-2xl transition-transform group-hover:scale-110 group-hover:rotate-6"
                style={{
                  background: `linear-gradient(135deg, oklch(0.7 0.2 ${a.hue} / 0.3), oklch(0.7 0.2 ${a.hue} / 0.1))`,
                  color: `oklch(0.88 0.15 ${a.hue})`,
                }}
              >
                <a.icon size={22} />
              </div>
              <h3 className="font-display text-lg font-bold">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}