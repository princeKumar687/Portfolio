import { Code2, Globe, Database, Wrench, Users } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { skills } from '@/data/content';

const categories = [
  { key: 'programming', label: 'Programming Languages', icon: Code2, items: skills.programming },
  { key: 'web', label: 'Web Development', icon: Globe, items: skills.web },
  { key: 'database', label: 'Database', icon: Database, items: skills.database },
  { key: 'tools', label: 'Tools & Platforms', icon: Wrench, items: skills.tools },
  { key: 'soft', label: 'Soft Skills', icon: Users, items: skills.soft },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-5 sm:px-8">
      <div className="glow-orb w-[350px] h-[350px] bg-blue-600/10 top-1/4 right-[-120px]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="What I Work With"
          title="My" highlight="Skills"
          subtitle="Technologies and abilities I'm building through coursework, projects and continuous practice."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, idx) => (
            <div
              key={cat.key}
              className={`reveal glass-card glass-card-hover rounded-2xl p-6 ${idx === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/25">
                  <cat.icon size={20} className="text-blue-400" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">{cat.label}</h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {cat.items.map((skill) => (
                  <span
                    key={skill}
                    className="skill-badge px-4 py-2 rounded-lg bg-blue-500/8 border border-blue-500/20 text-gray-200 text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
