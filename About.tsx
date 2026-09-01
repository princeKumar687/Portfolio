import { GraduationCap, Cpu, Code2, Brain, Lightbulb } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '@/data/content';

const focusAreas = [
  { icon: Code2, label: 'Front-End Development' },
  { icon: Brain, label: 'AI / ML' },
  { icon: Cpu, label: 'Programming' },
  { icon: Lightbulb, label: 'Problem Solving' },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 px-5 sm:px-8">
      <div className="glow-orb w-[300px] h-[300px] bg-blue-600/10 top-1/3 left-[-100px]" />
      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeading eyebrow="Get To Know Me" title="About" highlight="Me" />

        <div className="grid lg:grid-cols-5 gap-8 items-stretch">
          {/* Profile card */}
          <div className="reveal lg:col-span-2 glass-card glass-card-hover rounded-2xl p-8 flex flex-col items-center text-center">
            <div className="grid place-items-center w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 text-white text-3xl font-bold font-display shadow-xl shadow-blue-600/30 mb-5">
              {profile.initials}
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-1">{profile.name}</h3>
            <p className="text-blue-400 text-sm font-medium mb-4">{profile.tagline}</p>
            <div className="w-full pt-4 border-t border-blue-500/10">
              <p className="text-gray-400 text-sm leading-relaxed">
                Computer Science & Engineering student specializing in{' '}
                <span className="text-blue-300 font-medium">Artificial Intelligence and Machine Learning</span>.
              </p>
            </div>
          </div>

          {/* About content */}
          <div className="reveal lg:col-span-3 glass-card rounded-2xl p-8">
            <h3 className="font-display text-2xl font-bold text-white mb-4">Hello! Here's a little about me.</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              I'm <span className="text-white font-semibold">{profile.name}</span>, a B.Tech Computer Science and
              Engineering student at Lovely Professional University, specializing in{' '}
              <span className="text-blue-300 font-medium">Artificial Intelligence and Machine Learning</span>.
            </p>
            <p className="text-gray-400 leading-relaxed mb-4">
              I'm an aspiring <span className="text-blue-300 font-medium">Front-End Developer</span> with a strong
              interest in web development, programming, AI/ML and problem solving. I enjoy building modern,
              responsive web experiences and continuously sharpening my programming skills.
            </p>
            <p className="text-gray-400 leading-relaxed mb-6">
              Through academic projects, hands-on practice and self-learning, I'm developing a solid foundation
              across software development and intelligent systems — always eager to learn and create meaningful
              technology.
            </p>

            <p className="text-gray-300 font-semibold text-sm mb-3">Areas of interest:</p>
            <div className="grid grid-cols-2 gap-3">
              {focusAreas.map((area) => (
                <div
                  key={area.label}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-500/5 border border-blue-500/15 hover:border-blue-500/40 transition-colors"
                >
                  <area.icon size={20} className="text-blue-400" />
                  <span className="text-gray-200 text-sm font-medium">{area.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
