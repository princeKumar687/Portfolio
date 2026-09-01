import { Code2, Monitor, Brain, Cpu, GitBranch, Compass } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { experienceItems, strengths } from '@/data/content';

const itemIcons = [Code2, Monitor, Brain, Cpu, GitBranch, Compass];

const strengthIcons: Record<string, typeof Code2> = {
  'Problem Solving': Code2,
  Communication: Monitor,
  Teamwork: Compass,
  'Continuous Learning': Brain,
  Programming: GitBranch,
  'Interest in Technology': Cpu,
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 px-5 sm:px-8">
      <div className="glow-orb w-[300px] h-[300px] bg-blue-600/10 bottom-1/4 left-[-100px]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="My Learning Journey"
          title="Academic & Project" highlight="Experience"
          subtitle="Hands-on practice and learning across programming, web development, AI/ML and hardware projects — without claiming professional employment."
        />

        {/* Experience items */}
        <div className="grid sm:grid-cols-2 gap-5 mb-20">
          {experienceItems.map((item, idx) => {
            const Icon = itemIcons[idx] ?? Code2;
            return (
              <div
                key={item.title}
                className="reveal glass-card glass-card-hover rounded-2xl p-6 flex gap-4"
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <div className="shrink-0 grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/25">
                  <Icon size={22} className="text-blue-400" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white mb-1.5">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Strengths */}
        <div className="reveal text-center mb-10">
          <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">My Strengths</h3>
          <div className="section-line mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {strengths.map((s, idx) => {
            const Icon = strengthIcons[s.title] ?? Code2;
            return (
              <div
                key={s.title}
                className="reveal glass-card glass-card-hover rounded-2xl p-6 text-center"
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <div className="grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-600/30 mb-4 mx-auto">
                  <Icon size={24} className="text-white" />
                </div>
                <h4 className="font-display text-lg font-bold text-white">{s.title}</h4>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
