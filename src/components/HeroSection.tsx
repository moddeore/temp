import { motion } from 'framer-motion';
import { ChevronDown, Code2, FileText, Github, Instagram, Linkedin } from 'lucide-react';
import { SITE } from '../data/portfolio';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Mobile Background */}
      <div className="absolute inset-0 z-0 overflow-hidden md:hidden">
        <motion.img
          src={SITE.heroMobile}
          alt="Mod Deore - AI/ML & Full-Stack Developer"
          initial={{ scale: 1.04, opacity: 0 }}
          animate={{ scale: [1.04, 1.01, 1.04], opacity: 1 }}
          transition={{
            opacity: { duration: 1.1, ease: 'easeOut' },
            scale: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/90" />
        {/* Mobile text stack */}
        <div className="relative z-[5] flex flex-col justify-end h-full px-6 pb-40">
          <p className="text-xs font-medium tracking-[0.2em] text-white/90 mb-3">
            HI, I&apos;M <span className="font-bold text-primary underline underline-offset-4">{SITE.fullName}</span>
          </p>
          <h1 className="text-4xl sm:text-5xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-white">
            {SITE.heroHeadline.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-2 text-sm font-medium text-sky-200">
            {SITE.heroTags.map((tag, i) => (
              <span key={tag} className="flex items-center gap-2">
                {tag}
                {i < SITE.heroTags.length - 1 && <span className="text-primary/70">|</span>}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm text-white/80 leading-relaxed max-w-sm">
            {SITE.heroLeftTagline.join(' ')}
          </p>
          <div className="mt-5">
            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 glass-morphism px-4 py-2 rounded-full text-xs font-medium text-white border border-primary/40 hover:bg-primary/15 transition-colors"
            >
              <FileText size={14} className="text-primary" />
              View Resume
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Background */}
      <div className="absolute inset-0 z-0 hidden md:block">
        <motion.img
          src={SITE.heroDesktop}
          alt="Mod Deore - AI/ML & Full-Stack Developer"
          initial={{ opacity: 0, scale: 1.035 }}
          animate={{ opacity: 1, scale: [1.035, 1.01, 1.035] }}
          transition={{
            opacity: { duration: 1.2, ease: 'easeOut' },
            scale: { duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
          }}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: 'center 25%' }}
        />

        {/* Subtle ambient light sweeps */}
        <motion.div
          className="pointer-events-none absolute -left-[30%] top-[-20%] z-[1] h-[150%] w-[25%] rotate-[18deg] bg-gradient-to-r from-transparent via-blue-200/[0.045] to-transparent blur-3xl"
          animate={{ x: ['0vw', '155vw'] }}
          transition={{ duration: 18, repeat: Infinity, repeatDelay: 5, ease: 'linear' }}
        />
        <motion.div
          className="pointer-events-none absolute -left-[10%] top-[10%] z-[1] h-[55%] w-[36%] rounded-full bg-blue-400/[0.04] blur-[100px]"
          animate={{ x: [0, 60, 0], y: [0, 30, 0], opacity: [0.3, 0.65, 0.3] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="pointer-events-none absolute -right-[10%] bottom-[5%] z-[1] h-[50%] w-[34%] rounded-full bg-violet-400/[0.04] blur-[110px]"
          animate={{ x: [0, -55, 0], y: [0, -25, 0], opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />

        {/* Left Hero Typography */}
        <div className="absolute left-[4%] top-[27%] z-[5] w-[36%]">
          <div className="overflow-hidden">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: EASE }}
              className="mb-5 text-[clamp(13px,1.1vw,20px)] font-medium tracking-[0.16em] text-white"
            >
              HI, I&apos;M{' '}
              <motion.span
                className="font-bold underline underline-offset-4"
                animate={{
                  color: ['#ffffff', '#93c5fd', '#c4b5fd', '#67e8f9', '#ffffff'],
                  textShadow: [
                    '0 0 0px rgba(147,197,253,0)',
                    '0 0 16px rgba(147,197,253,0.55)',
                    '0 0 16px rgba(196,181,253,0.55)',
                    '0 0 16px rgba(103,232,249,0.55)',
                    '0 0 0px rgba(147,197,253,0)',
                  ],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              >
                {SITE.fullName}
              </motion.span>
            </motion.div>
          </div>

          <div className="space-y-0.5">
            {SITE.heroHeadline.map((line, idx) => (
              <div key={line} className="overflow-hidden">
                <motion.h1
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.85, delay: 0.4 + idx * 0.12, ease: EASE }}
                  className={`text-[clamp(40px,4.1vw,74px)] font-black uppercase leading-[0.88] tracking-[-0.045em] ${
                    idx === 1
                      ? 'text-white'
                      : 'bg-clip-text text-transparent bg-[linear-gradient(120deg,#ffffff_0%,#ffffff_35%,#93c5fd_55%,#c4b5fd_75%,#ffffff_100%)]'
                  }`}
                >
                  {line}
                </motion.h1>
              </div>
            ))}
          </div>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 64, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.0, ease: 'easeOut' }}
            className="relative mt-6 h-[2px] overflow-hidden bg-white/40"
          >
            <motion.span
              className="absolute inset-y-0 left-0 w-6 bg-primary blur-[1px]"
              animate={{ x: ['-30px', '80px'] }}
              transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.15, ease: EASE }}
            className="mt-5 flex items-center whitespace-nowrap text-[clamp(14px,1.2vw,22px)] font-medium tracking-wide text-white"
          >
            {SITE.heroTags.map((tag, i) => (
              <span key={tag} className="flex items-center">
                <motion.span
                  animate={{ color: ['#ffffff', '#93c5fd', '#c4b5fd', '#67e8f9', '#ffffff'] }}
                  transition={{ duration: 8, repeat: Infinity, delay: i * 1.1, ease: 'easeInOut' }}
                >
                  {tag}
                </motion.span>
                {i < SITE.heroTags.length - 1 && (
                  <span className="mx-3 text-primary/60">|</span>
                )}
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.3, ease: EASE }}
            className="mt-4 max-w-[34vw] text-[clamp(13px,1.05vw,19px)] leading-relaxed text-white/85"
          >
            {SITE.heroLeftTagline[0]}
            <br />
            {SITE.heroLeftTagline[1]}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.45, ease: EASE }}
            className="mt-6 flex items-center gap-3"
          >
            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 glass-morphism px-5 py-2.5 rounded-full text-sm font-medium text-white border border-primary/40 hover:bg-primary/15 hover:border-primary/70 transition-all"
            >
              <FileText size={16} className="text-primary" />
              View Resume
            </a>
            <button
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white/80 hover:text-white border border-white/15 hover:border-white/35 transition-all"
            >
              Explore Projects
            </button>
          </motion.div>
        </div>

        {/* Right Side Slogan */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.95, delay: 0.95, ease: EASE }}
          className="absolute right-[3.2%] top-[41%] z-[5] w-[17.5%] text-white"
        >
          <div className="uppercase text-[clamp(9px,0.78vw,15px)] font-semibold leading-[2] tracking-[0.34em] text-sky-100/95">
            {SITE.heroRightSlogan[0]}
            <br />
            {SITE.heroRightSlogan[1]}
          </div>
          <div className="relative mt-5 mb-4 h-[3px] w-[72px] overflow-hidden bg-white/20">
            <motion.div
              className="absolute inset-y-0 left-0 w-8"
              animate={{
                x: ['-35px', '90px'],
                backgroundColor: ['#93c5fd', '#c4b5fd', '#67e8f9', '#93c5fd'],
              }}
              transition={{
                x: { duration: 3, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' },
                backgroundColor: { duration: 10, repeat: Infinity, ease: 'easeInOut' },
              }}
            />
          </div>
          <p className="text-[clamp(12px,0.98vw,18px)] leading-relaxed text-white/85">
            {SITE.heroRightTagline[0]}
            <br />
            {SITE.heroRightTagline[1]}
          </p>
        </motion.div>
      </div>

      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.55, ease: EASE }}
        className="absolute bottom-24 left-6 md:bottom-12 md:left-14 z-[10] flex space-x-3"
      >
        {[
          { href: SITE.socials.github, icon: Github, label: 'GitHub' },
          { href: SITE.socials.linkedin, icon: Linkedin, label: 'LinkedIn' },
          { href: SITE.socials.leetcode, icon: Code2, label: 'LeetCode' },
          { href: SITE.socials.instagram, icon: Instagram, label: 'Instagram' },
        ].map(({ href, icon: Icon, label }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            whileHover={{ y: -6, scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="glass-morphism rounded-full p-3 text-gray-300 hover:text-primary hover:bg-white/[0.08] hover:border-primary/40 transition-colors"
          >
            <Icon size={20} />
          </motion.a>
        ))}
      </motion.div>

      {/* Scroll Down */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-24 right-6 md:bottom-10 md:right-10 z-[10]"
      >
        <button
          onClick={() => scrollTo('about')}
          aria-label="Scroll to About section"
          className="group flex flex-col items-center text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
        >
          <span className="mb-1.5">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 6, 0], opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown size={18} />
          </motion.div>
        </button>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-[4] bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.35)_100%)]" />
    </section>
  );
}
