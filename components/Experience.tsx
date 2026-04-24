'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Senior Full-Stack Developer',
    company: 'TechFlow Inc.',
    period: '2022 — Present',
    description: 'Lead development of a microservices-based SaaS platform serving 100k+ users. Architected real-time features, mentored 4 junior engineers, and improved performance by 40%.',
    skills: ['Next.js', 'TypeScript', 'AWS', 'PostgreSQL'],
  },
  {
    type: 'work',
    title: 'Full-Stack Developer',
    company: 'PixelCraft Agency',
    period: '2020 — 2022',
    description: 'Delivered 20+ client projects spanning e-commerce, content platforms, and SaaS tools. Established frontend architecture standards and CI/CD pipelines.',
    skills: ['React', 'Node.js', 'MongoDB', 'Docker'],
  },
  {
    type: 'work',
    title: 'Frontend Developer',
    company: 'StartupHub',
    period: '2019 — 2020',
    description: 'Built and maintained consumer-facing features for a fintech startup. Collaborated closely with design team to implement pixel-perfect UI from Figma specs.',
    skills: ['React', 'Redux', 'GraphQL', 'Figma'],
  },
  {
    type: 'education',
    title: 'B.Sc. Computer Science',
    company: 'University of Technology',
    period: '2015 — 2019',
    description: 'Graduated with honors. Specialization in software engineering and human-computer interaction. Thesis on performant React rendering strategies.',
    skills: ['Algorithms', 'Data Structures', 'HCI'],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-28 px-6 bg-white/[0.01]" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 text-sm font-semibold uppercase tracking-widest">Journey</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3">Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-indigo-500/20 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative flex gap-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-row`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 mt-1.5">
                  <div className="w-4 h-4 rounded-full bg-indigo-500 border-2 border-indigo-300 shadow-lg shadow-indigo-500/50" />
                </div>

                {/* Spacer for desktop alternating layout */}
                <div className="hidden md:block flex-1" />

                {/* Content */}
                <div className="flex-1 ml-12 md:ml-0">
                  <div className="glass rounded-2xl p-6 hover:border-indigo-500/30 transition-colors">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        {exp.type === 'work' ? (
                          <Briefcase size={14} className="text-indigo-400" />
                        ) : (
                          <GraduationCap size={14} className="text-indigo-400" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-bold text-white">{exp.title}</h3>
                        <p className="text-indigo-400 text-sm">{exp.company}</p>
                        <p className="text-slate-600 text-xs mt-0.5">{exp.period}</p>
                      </div>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill) => (
                        <span key={skill} className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 rounded text-xs text-indigo-400">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
