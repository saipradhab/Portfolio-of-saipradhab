import { Github, Linkedin, Mail, ArrowUp, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/5 px-4 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <div className="font-display gradient-text text-lg font-bold">Sai Pradhab M</div>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-sm text-muted-foreground md:justify-start">
            Made with <Heart size={12} className="text-accent fill-current" /> by Sai Pradhab M
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/saipradhab"
            target="_blank"
            rel="noreferrer"
            className="glass hover:text-primary grid h-10 w-10 place-items-center rounded-xl transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/sai-pradhab-970b07382"
            target="_blank"
            rel="noreferrer"
            className="glass hover:text-primary grid h-10 w-10 place-items-center rounded-xl transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="mailto:240209.cs@rmkec.ac.in"
            className="glass hover:text-primary grid h-10 w-10 place-items-center rounded-xl transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="from-primary to-secondary text-primary-foreground fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br shadow-[0_10px_40px_-10px_oklch(0.75_0.18_285/0.6)]"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-background fixed inset-0 z-[200] grid place-items-center"
        >
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
              className="mx-auto h-16 w-16 rounded-full border-2 border-transparent"
              style={{
                borderTopColor: "oklch(0.75 0.18 285)",
                borderRightColor: "oklch(0.78 0.18 340)",
              }}
            />
            <div className="font-display gradient-text mt-6 text-lg font-bold tracking-wider">
              SAI PRADHAB
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}