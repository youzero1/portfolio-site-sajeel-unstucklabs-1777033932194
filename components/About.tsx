'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Palette, Zap, Heart } from 'lucide-react';

const traits = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing readable, maintainable, and scalable code is my top priority.',
  },
  {
    icon: Palette,
    title: 'Design Eye',
    description: 'Bridging the gap between design and development with pixel-perfect precision.',
  },
  {
    icon: Zap,
    title: 'Performance',
    description: 'Optimizing every millisecond to deliver lightning-fast user experiences.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Genuinely excited about technology and continuous learning every day.',
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">Who I Am</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="relative">
              <div className="w-64 h-64 mx-auto lg:mx-0 rounded-3xl overflow-hidden relative glass glow">
                <div
                  className="w-full h-full"
                  style={{
                    background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%)',
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center text-8xl font-black gradient-text">
                    AM
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 lg:bottom-0 lg:right-0 glass px-4 py-2 rounded-xl text-sm">
                <span className="text-indigo-400 font-bold">5+</span>
                <span className="text-slate-400 ml-1">Years Experience</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Building the future of the web, one component at a time.
            </h3>
            <p className="text-slate-400 leading-relaxed mb-6">
              Hi! I&apos;m Alex, a passionate full-stack developer with over 5 years of experience building modern web applications. I specialize in React, Next.js, Node.js, and TypeScript — creating products that are both beautiful and highly functional.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              When I&apos;m not coding, you&apos;ll find me exploring new design trends, contributing to open-source projects, or hiking in the mountains. I believe the best software is built at the intersection of engineering excellence and thoughtful design.
            </p>
            <div className="flex flex-wrap gap-3">
              {['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full glass text-sm text-indigo-300">
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Traits grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {traits.map((trait, i) => {
            const Icon = trait.icon;
            return (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-indigo-500/30 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-4">
                  <Icon size={20} className="text-indigo-400" />
                </div>
                <h4 className="font-semibold text-white mb-2">{trait.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{trait.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
