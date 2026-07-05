import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2 } from "lucide-react";
import { Section } from "./Section";

const info = [
  { icon: Mail, label: "Email", value: "240209.cs@rmkec.ac.in", href: "mailto:240209.cs@rmkec.ac.in" },
  { icon: Phone, label: "Phone", value: "+91 902557164", href: "tel:+91902557164" },
  { icon: MapPin, label: "Location", value: "Mogappair, Chennai", href: "#" },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "sai-pradhab",
    href: "https://www.linkedin.com/in/sai-pradhab-970b07382",
  },
  { icon: Github, label: "GitHub", value: "saipradhab", href: "https://github.com/saipradhab" },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Hi Sai,%0D%0A%0D%0A${encodeURIComponent(form.message)}%0D%0A%0D%0A— ${encodeURIComponent(form.name)} (${encodeURIComponent(form.email)})`;
    window.location.href = `mailto:240209.cs@rmkec.ac.in?subject=Portfolio%20Contact%20from%20${encodeURIComponent(form.name)}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <Section
      id="contact"
      eyebrow="Get in Touch"
      title={
        <>
          Let's build <span className="gradient-text">something great</span>
        </>
      }
      subtitle="Open to internships, freelance work, and interesting collaborations."
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 flex flex-col gap-3"
        >
          {info.map((it, i) => (
            <motion.a
              key={it.label}
              href={it.href}
              target={it.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ x: 4 }}
              className="glass hover:border-primary/40 group flex items-center gap-4 rounded-2xl p-4 transition-colors"
            >
              <div className="from-primary/25 to-accent/15 text-primary group-hover:text-accent grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br transition-colors">
                <it.icon size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  {it.label}
                </div>
                <div className="truncate text-sm font-medium">{it.value}</div>
              </div>
            </motion.a>
          ))}

          <div className="glass mt-2 overflow-hidden rounded-2xl">
            <iframe
              title="Location"
              src="https://www.google.com/maps?q=Mogappair,Chennai&output=embed"
              className="h-48 w-full opacity-90"
              loading="lazy"
            />
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={submit}
          className="glass lg:col-span-3 relative overflow-hidden rounded-3xl p-6 sm:p-8"
        >
          <div className="from-primary/20 to-accent/10 absolute -right-32 -top-32 h-72 w-72 rounded-full bg-gradient-to-br blur-3xl" />
          <div className="relative space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Your Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ada Lovelace"
                  className="glass focus:border-primary/60 mt-2 w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="glass focus:border-primary/60 mt-2 w-full rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Message
              </label>
              <textarea
                required
                rows={6}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project, role, or idea…"
                className="glass focus:border-primary/60 mt-2 w-full resize-none rounded-xl px-4 py-3 text-sm outline-none transition-colors"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="from-primary to-secondary text-primary-foreground inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r px-6 py-3.5 text-sm font-semibold shadow-[0_10px_40px_-10px_oklch(0.75_0.18_285/0.6)] transition-all"
            >
              {sent ? (
                <>
                  <CheckCircle2 size={16} /> Message ready in your mail app
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </motion.button>
          </div>
        </motion.form>
      </div>
    </Section>
  );
}