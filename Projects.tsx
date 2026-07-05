import { motion } from "framer-motion";
import { Github, ExternalLink, Sparkles, Monitor, BarChart3, Briefcase } from "lucide-react";
import { Section } from "./Section";

const projects = [
  {
    icon: Monitor,
    title: "Portfolio Website",
    tagline: "Personal brand, built from scratch",
    description:
      "A modern, responsive portfolio showcasing skills, projects, education, achievements, certifications, and contact information.",
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "Modern UI",
      "Responsive Design",
      "Smooth Animations",
      "Download Resume",
      "Project Showcase",
      "Contact Form",
    ],
    github: "https://github.com/saipradhab",
    demo: "#",
    gradient: "from-primary/40 via-accent/30 to-secondary/40",
  },
  {
    icon: BarChart3,
    title: "Digital Productivity & Internet Analytics",
    tagline: "Desktop analytics for focus",
    description:
      "A desktop application that helps users monitor internet usage, screen time, and active applications while generating productivity insights through analytics and reports.",
    tech: ["Python", "Tkinter", "SQLite", "Matplotlib"],
    features: [
      "Real-Time Internet Monitoring",
      "Screen Time Tracking",
      "Active Application Tracking",
      "Productivity Dashboard",
      "Daily Activity Report",
      "SQLite Storage",
      "Charts & Visual Reports",
      "Productivity Score",
    ],
    github: "https://github.com/Hamsiny-C/Digital-Productivity-Analytics",
    demo: null,
    gradient: "from-secondary/40 via-primary/30 to-accent/30",
  },
  {
    icon: Briefcase,
    title: "Job Finder",
    tagline: "Search jobs. Land opportunities.",
    description:
      "A responsive job search platform that enables users to browse and search for job opportunities using a clean and modern interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "Smart Job Search",
      "Browse Jobs",
      "Category Filter",
      "Responsive Design",
      "Modern UI",
      "Secure Authentication",
      "Job Management",
      "Fast Performance",
    ],
    github: "https://github.com/saipradhab",
    demo: "https://hamsiny-c.lovable.app",
    gradient: "from-accent/40 via-secondary/30 to-primary/40",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title={
        <>
          Things I've <span className="gradient-text">designed & shipped</span>
        </>
      }
      subtitle="A curated selection of full-stack, analytics, and product-focused work."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className="glass hover:border-primary/40 group relative flex flex-col overflow-hidden rounded-3xl transition-all hover:shadow-[0_20px_60px_-20px_oklch(0.75_0.18_285/0.4)]"
          >
            <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${p.gradient}`}>
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 30%, oklch(1 0 0 / 0.4) 0%, transparent 40%), radial-gradient(circle at 80% 70%, oklch(1 0 0 / 0.3) 0%, transparent 40%)",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass text-primary-foreground/90 grid h-20 w-20 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <p.icon size={36} />
                </div>
              </div>
              <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
                <Sparkles size={10} /> Featured
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-xl font-bold">{p.title}</h3>
              <p className="text-primary mt-1 text-xs font-medium uppercase tracking-wider">
                {p.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="border-primary/20 bg-primary/10 text-primary rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <ul className="mt-4 grid flex-1 grid-cols-2 gap-x-2 gap-y-1 text-[12px] text-muted-foreground">
                {p.features.slice(0, 6).map((f) => (
                  <li key={f} className="flex items-center gap-1.5">
                    <span className="bg-primary/70 h-1 w-1 rounded-full" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex gap-2">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="glass hover:bg-primary/15 flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-colors"
                >
                  <Github size={14} /> Code
                </a>
                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="from-primary to-secondary text-primary-foreground flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r py-2 text-xs font-semibold shadow-lg transition-transform hover:scale-105"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}