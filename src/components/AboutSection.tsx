import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Cloud,
  Compass,
  Database,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  Rocket,
  Server,
  Sparkles,
  UserCheck,
  Workflow,
} from 'lucide-react';
import { CORE_EXPERTISE, EDUCATION, PROFILE_OVERVIEW, SITE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const GROUP_ICONS = [Brain, Sparkles, Server, Layers, Database, Cloud];

const CURRENTLY_EXPLORING = [
  {
    title: 'LangChain & LangGraph · Multi-Agent AI',
    description: 'Building stateful, tool-calling multi-agent workflows and orchestration pipelines.',
    icon: Workflow,
    accent: 'from-violet-500/20 to-purple-500/20 text-violet-300 border-violet-400/25',
  },
  {
    title: 'GeoAI',
    description: 'Applying machine learning and computer vision to geospatial and location-aware data.',
    icon: Globe,
    accent: 'from-teal-500/20 to-cyan-500/20 text-teal-300 border-teal-400/25',
  },
  {
    title: 'Agent Deployment',
    description: 'Containerizing, serving, and monitoring reliable AI agents in production.',
    icon: Rocket,
    accent: 'from-sky-500/20 to-blue-500/20 text-sky-300 border-sky-400/25',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-gradient-to-b from-background to-background/95 relative overflow-hidden section-padding"
    >
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading title="About Me" subtitle="My Story" />

        <div className="grid md:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 space-y-5 text-gray-300 leading-relaxed"
          >
            <p className="text-lg">
              I&apos;m a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400 font-semibold">
                Computer Engineering undergraduate
              </span>{' '}
              at MIT Academy of Engineering (2024–2028) maintaining a{' '}
              <span className="text-white font-semibold">9.02 CGPA</span>, focused on building practical{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400 font-medium">
                AI-powered applications
              </span>
              , machine learning pipelines, and full-stack software systems.
            </p>
            <p>
              My core strength lies in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-pink-400 font-medium">
                Python, Machine Learning, Deep Learning, and NLP
              </span>{' '}
              — working with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-400 font-medium">
                TensorFlow, Keras, CNNs, scikit-learn, and data preprocessing
              </span>{' '}
              to train, evaluate, and deploy reliable models on real-world datasets.
            </p>
            <p>
              On the engineering side, I build{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-300 font-medium">
                backend REST APIs, database-driven systems, and full-stack web apps
              </span>{' '}
              using{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-400 font-medium">
                Flask, FastAPI, Node.js, Express, React, MongoDB, MySQL, and Oracle DB
              </span>
              , complete with JWT authentication and RBAC.
            </p>
            <p>
              I&apos;m actively exploring{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-purple-400 font-medium">
                Generative AI, LLMs, Agentic AI, and Geospatial Intelligence (GeoAI)
              </span>
              , applying container and cloud tools like{' '}
              <span className="text-white/90 font-medium">Docker and AWS (EC2, S3, IAM, VPC, Athena)</span>{' '}
              to ship dependable solutions.
            </p>
            <p>
              Beyond coursework, I thrive in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-rose-400 font-medium">
                hackathons, coding competitions, and campus leadership
              </span>{' '}
              — serving as CMO of the 10X Club MITAOE, leading Team Satwik (Top 10) in SIH 2025 inter-college selection,
              and securing Second Runner-Up (3rd Place) at CodeSprint 2025.
            </p>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center glass-morphism px-6 py-3 rounded-lg border border-primary/30 text-white font-medium hover:bg-primary/10 transition-colors group"
              >
                Let&apos;s Connect
                <ArrowRight size={17} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={SITE.resumeUrl}
                download="Mod_Deore_Resume.pdf"
                className="inline-flex items-center px-5 py-3 rounded-lg border border-white/10 text-gray-200 font-medium hover:bg-white/5 hover:border-white/25 transition-colors"
              >
                <FileText size={16} className="mr-2 text-primary" />
                Download Resume
              </a>
            </div>

            {/* Currently Exploring */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-6 glass-morphism rounded-xl p-5 border border-white/10 shadow-xl"
            >
              <h4 className="text-sm uppercase tracking-wider text-gray-400 mb-4 flex items-center gap-2">
                <Compass size={16} className="text-primary" />
                Currently Exploring
                <div className="h-px bg-gradient-to-r from-primary/30 to-transparent flex-grow ml-2" />
              </h4>
              <div className="space-y-3">
                {CURRENTLY_EXPLORING.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-lg bg-white/[0.03] border border-white/5 p-3.5 hover:border-primary/25 transition-colors"
                    >
                      <div
                        className={`p-2 rounded-lg bg-gradient-to-br border shrink-0 mt-0.5 ${item.accent}`}
                      >
                        <Icon size={15} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white leading-snug">{item.title}</p>
                        <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Cards */}
          <div className="md:col-span-7 space-y-6">
            {/* Profile Overview */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="glass-morphism rounded-xl p-6 border border-white/10 shadow-xl"
            >
              <h3 className="text-xl font-semibold mb-5 flex items-center">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Profile Overview
                </span>
                <div className="h-px bg-gradient-to-r from-blue-500/50 to-purple-500/30 flex-grow ml-4" />
              </h3>
              <div className="space-y-4">
                {PROFILE_OVERVIEW.map((row) => (
                  <div key={row.label} className="flex items-start gap-4">
                    <div className="glass-morphism p-2 rounded-lg shrink-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
                      <UserCheck size={17} className="text-primary" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-gray-400">{row.label}</div>
                      <div className="font-medium text-white/95 text-sm sm:text-base">{row.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Core Expertise */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="glass-morphism rounded-xl p-6 border border-white/10 shadow-xl"
            >
              <h4 className="text-sm uppercase tracking-wider text-gray-400 mb-5 flex items-center">
                Core Expertise
                <div className="h-px bg-gradient-to-r from-transparent via-gray-500/30 to-transparent flex-grow ml-4" />
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {CORE_EXPERTISE.map((group, idx) => {
                  const Icon = GROUP_ICONS[idx % GROUP_ICONS.length];
                  return (
                    <div key={group.name} className="space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className={`p-1.5 rounded-md bg-gradient-to-br ${group.color} text-white`}>
                          <Icon size={16} />
                        </div>
                        <h5 className="font-medium text-sm text-white">{group.name}</h5>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill) => (
                          <motion.span
                            key={skill.name}
                            whileHover={{ y: -2, boxShadow: `0 8px 20px -6px ${skill.hex}88` }}
                            className="inline-flex items-center gap-1.5 glass-morphism px-3 py-1 rounded-full text-xs border border-white/5 hover:border-primary/30 transition-colors cursor-default text-gray-200"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: skill.hex }}
                            />
                            {skill.name}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Education Strip */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="glass-morphism rounded-xl p-5 border border-white/10"
            >
              <h4 className="text-sm uppercase tracking-wider text-gray-400 mb-4 flex items-center gap-2">
                <GraduationCap size={16} className="text-primary" />
                Education
                <div className="h-px bg-gradient-to-r from-primary/30 to-transparent flex-grow ml-2" />
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-lg bg-white/[0.03] border border-white/5 p-3.5"
                  >
                    <p className="text-xs font-mono text-primary">{edu.duration}</p>
                    <p className="text-sm font-semibold text-white mt-1 leading-snug">{edu.institution}</p>
                    <p className="text-xs text-gray-400 mt-1">{edu.degree}</p>
                    <p className="text-xs font-semibold text-emerald-400 mt-1.5">{edu.score}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
