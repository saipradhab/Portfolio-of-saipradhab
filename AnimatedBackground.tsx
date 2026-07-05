import { motion } from "framer-motion";

export function AnimatedBackground() {
  const shapes = [
    { size: 500, x: "10%", y: "5%", delay: 0, hue: 285 },
    { size: 400, x: "80%", y: "20%", delay: 2, hue: 200 },
    { size: 350, x: "60%", y: "70%", delay: 4, hue: 340 },
    { size: 450, x: "5%", y: "80%", delay: 1, hue: 260 },
  ];
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-hero-gradient absolute inset-0" />
      {shapes.map((s, i) => (
        <motion.div
          key={i}
          className="animate-float-slow absolute rounded-full opacity-30 blur-3xl"
          style={{
            width: s.size,
            height: s.size,
            left: s.x,
            top: s.y,
            background: `radial-gradient(circle, oklch(0.7 0.2 ${s.hue}), transparent 70%)`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}

export function Particles() {
  const particles = Array.from({ length: 40 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((_, i) => {
        const size = Math.random() * 3 + 1;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 10;
        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-primary/60"
            style={{
              width: size,
              height: size,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}