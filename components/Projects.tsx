'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'SaaS Analytics Platform',
    description: 'A real-time analytics dashboard built for SaaS companies. Features interactive charts, custom reporting, and multi-tenant architecture serving 50k+ users.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Recharts'],
    color: 'from-indigo-600 to-violet-600',
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-featured e-commerce solution with AI-powered recommendations, real-time inventory, and seamless checkout — processing $2M+ in monthly transactions.',
    tags: ['React', 'Node.js', 'Stripe', 'MongoDB', 'AWS'],
    color: 'from-cyan-600 to-blue-600',
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
  },
  {
    title: 'AI Writing Assistant',
    description: 'GPT-4 powered writing tool with real-time collaboration, version history, and smart suggestions. Trusted by 10k+ writers worldwide.',
    tags: ['Next.js', 'OpenAI', 'Prisma', 'WebSockets', 'Vercel'],
    color: 'from-fuchsia-600 to-pink-600',
    github: 'https://github.com',
    live: 'https://example.com',
    featured: true,
  },
  {
    title: 'Dev Portfolio Builder',
    description: 'No-code portfolio generator for developers with 20+ themes, custom domains, and GitHub stats integration.',
    tags: ['Next.js', 'Tailwind', 'Supabase'],
    color: 'from-emerald-600 to-teal-600',
    github: 'https://github.com',
    live: 'https://example.com',
    featured: false,
  },
  {
    title: 'Real-time Chat App',
    description: 'End-to-end encrypted messaging with presence indicators, file sharing, and thread support.',
    tags: ['React', 'Socket.io', 'Node.js', 'Redis'],
    color: 'from-orange-600 to-amber-600',
    github: 'https://github.com',
    live: 'https://example.com',
    featured: false,
  },
  {
    title: 'Open Source UI Kit',
    description: '60+ accessible, unstyled React components with comprehensive documentation and Figma design system.',
    tags: ['React', 'TypeScript', 'Storybook', 'Radix UI'],
    color: 'from-rose-600 to-red-600',
    github: 'https://github.com',
    live: 'https://example.com',
    featured: false,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [filter, setFilter] = useState<'all' | 'featured'>('all');

  const filtered = filter === 'featured' ? projects.filter((p) => p.featured) : projects;

  return (
    <section id="projects" className="py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">Selected Work</h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">Projects I&apos;ve built that I&apos;m proud of. Each one taught me something new.</p>

          <div className="flex items-center justify-center gap-3 mt-8">
            {(['all', 'featured'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === f
                    ? 'bg-indigo-600 text-white'
                    : 'glass text-slate-400 hover:text-white'
                }`}
              >
                {f === 'all' ? 'All Projects' : 'Featured'}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Card header with gradient */}
              <div className={`h-40 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/20 text-7xl font-black">{project.title.charAt(0)}</span>
                </div>
                <div className="absolute inset-0 bg-black/20" />
                {project.featured && (
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-white/20 backdrop-blur text-white text-xs font-medium">
                    Featured
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-white/5 rounded text-xs text-slate-400">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <Github size={15} />
                    Code
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                  <span className="ml-auto">
                    <ArrowRight size={15} className="text-indigo-500 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
