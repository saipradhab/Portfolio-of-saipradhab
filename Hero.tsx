import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, Github, Linkedin, MapPin, Sparkles } from "lucide-react";
import { Particles } from "./AnimatedBackground";

const roles = [
  "Computer Science Engineering Student",
  "Full Stack Developer",
  "Aspiring Software Engineer",
];

function useTyping() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing");

  useEffect(() => {
    const current = roles[i];
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (text.length < current.length) {
        t = setTimeout(() => setText(current.slice(0, text.length + 1)), 70);
      } else {
        t = setTimeout(() => setPhase("deleting"), 1600);
      }
    } else if (phase === "deleting") {
      if (text.length > 0) {
        t = setTimeout(() => setText(current.slice(0, text.length - 1)), 35);
      } else {
        setI((i + 1) % roles.length);
        setPhase("typing");
      }
    }
    return () => clearTimeout(t!);
  }, [text, phase, i]);

  return text;
}

export function Hero() {
  const typed = useTyping();
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center px-4 pt-24">
      <Particles />
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass mx-auto mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for internships & collaborations
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
        >
          <span className="block text-muted-foreground/80 text-2xl font-normal mb-4 tracking-normal sm:text-3xl">
            Hello, I'm
          </span>
          <span className="gradient-text animate-gradient bg-[length:200%_200%]">
            Sai Pradhab M
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 flex min-h-[2.5rem] items-center justify-center text-lg font-medium text-muted-foreground sm:text-2xl"
        >
          <Sparkles className="text-primary mr-2 h-5 w-5" />
          <span>{typed}</span>
          <span className="cursor-blink text-primary ml-1">|</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground/90 sm:text-lg"
        >
          Crafting elegant, high-performance web experiences with modern full-stack tools.
          Passionate about clean code, thoughtful design, and solving real-world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="/resume.pdf"
            download
            className="from-primary to-secondary text-primary-foreground group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r px-6 py-3.5 text-sm font-semibold shadow-[0_10px_40px_-10px_oklch(0.75_0.18_285/0.6)] transition-all hover:scale-105 hover:shadow-[0_10px_40px_-5px_oklch(0.75_0.18_285/0.8)]"
          >
            <Download size={16} />
            Download Resume
          </a>
          <a
            href="#projects"
            className="glass group inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-foreground transition-all hover:scale-105 hover:bg-white/10"
          >
            View Projects
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="glass inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-foreground transition-all hover:scale-105 hover:bg-white/10"
          >
            <Mail size={16} />
            Contact Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={14} className="text-primary" /> Chennai, India
          </span>
          <span className="text-muted-foreground/40">•</span>
          <a
            href="https://github.com/saipradhab"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
          >
            <Github size={14} /> GitHub
          </a>
          <span className="text-muted-foreground/40">•</span>
          <a
            href="https://www.linkedin.com/in/sai-pradhab-970b07382"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
          >
            <Linkedin size={14} /> LinkedIn
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="border-muted-foreground/30 flex h-10 w-6 items-start justify-center rounded-full border-2 p-1.5">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="bg-primary h-1.5 w-1.5 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}