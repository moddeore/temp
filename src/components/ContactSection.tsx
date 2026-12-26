import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { SITE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailtoSubject = encodeURIComponent(form.subject || `Portfolio Inquiry from ${form.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${SITE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 3500);
  };

  const socials = [
    { name: 'GitHub', icon: Github, url: SITE.socials.github },
    { name: 'LinkedIn', icon: Linkedin, url: SITE.socials.linkedin },
    { name: 'LeetCode', icon: Code2, url: SITE.socials.leetcode },
    { name: 'Instagram', icon: Instagram, url: SITE.socials.instagram },
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="section-container">
        <SectionHeading title="Contact Me" subtitle="Get In Touch" />

        <div className="grid md:grid-cols-2 gap-10">
          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <TiltCard className="h-full" glowOnHover={false}>
              <h3 className="text-xl font-semibold text-white mb-6">Send me a message</h3>

              {sent ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} className="text-primary" />
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-2">Opening your mail client!</h4>
                  <p className="text-gray-300 text-sm max-w-sm">
                    Thanks for reaching out, {form.name || 'friend'}. You can also email me directly at{' '}
                    <span className="text-primary">{SITE.email}</span>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-sm text-gray-300">
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full glass-morphism bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary/60 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-sm text-gray-300">
                        Your Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full glass-morphism bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary/60 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-sm text-gray-300">
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full glass-morphism bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary/60 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-sm text-gray-300">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full glass-morphism bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary/60 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center glass-morphism px-6 py-3 rounded-lg border border-primary/40 hover:bg-primary/15 transition-colors text-white font-medium"
                  >
                    <Send size={17} className="mr-2 text-primary" />
                    Send Message
                  </button>
                </form>
              )}
            </TiltCard>
          </motion.div>

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <TiltCard className="h-full" glowOnHover={false}>
              <h3 className="text-xl font-semibold text-white mb-7">Contact Information</h3>

              <div className="space-y-5 mb-8">
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start group"
                >
                  <div className="glass-morphism p-3 rounded-lg mr-4 group-hover:border-primary/40 transition-colors">
                    <Mail size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-400">Email</div>
                    <div className="font-medium text-white group-hover:text-primary transition-colors break-all">
                      {SITE.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start">
                  <div className="glass-morphism p-3 rounded-lg mr-4">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-400">Location</div>
                    <div className="font-medium text-white">{SITE.location}</div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-white mb-3">Connect with me</h4>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  I&apos;m always open to discussing new projects, AI/ML internships, collaborations, or opportunities to build impactful software together.
                </p>
                <div className="flex flex-wrap gap-3">
                  {socials.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.name}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.name}
                        title={s.name}
                        className="glass-morphism p-3 rounded-lg text-gray-200 hover:text-primary hover:bg-white/10 hover:border-primary/40 transition-colors"
                      >
                        <Icon size={20} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
