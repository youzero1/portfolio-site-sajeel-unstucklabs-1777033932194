'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Framer Motion', level: 80 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js / Express', level: 88 },
      { name: 'PostgreSQL', level: 82 },
      { name: 'GraphQL', level: 75 },
      { name: 'Redis', level: 70 },
    ],
  },
  {
    category: 'Tools & Cloud',
    skills: [
      { name: 'AWS / Vercel', level: 80 },
      { name: 'Docker', level: 75 },
      { name: 'Git / CI-CD', level: 88 },
      { name: 'Figma', level: 72 },
    ],
  },
];

const techStack = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Node.js',
  'Tailwind', 'PostgreSQL', 'GraphQL', 'Docker', 'AWS',
  'Redis', 'Prisma', 'Figma', 'Git', 'Vercel',
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-28 px-6 bg-white/[0.01]" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Skills</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">My Toolkit</h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">A collection of technologies and tools I use to bring ideas to life.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((cat, catIndex) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIndex * 0.15 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-6">{cat.category}</h3>
              <div className="space-y-5">
                {cat.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-300">{skill.name}</span>
                      <span className="text-indigo-400 font-medium">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: catIndex * 0.15 + skillIndex * 0.1 + 0.3, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{
                          background: 'linear-gradient(90deg, #6366f1, #a78bfa)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {techStack.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.6 + i * 0.04 }}
              className="px-4 py-2 glass rounded-full text-sm text-slate-300 hover:text-white hover:border-indigo-500/40 transition-colors duration-200 cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
