import { GraduationCap, BookOpen, Building2, CircleDot } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="relative py-24 px-5 sm:px-8 bg-[#0a1020]/40">
      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeading eyebrow="My Academic Journey" title="Education" />

        <div className="reveal relative">
          {/* Timeline line */}
          <div className="absolute left-6 sm:left-8 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/60 via-blue-500/30 to-transparent" />

          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 ml-16 sm:ml-20 relative">
            {/* Node */}
            <div className="absolute -left-[60px] sm:-left-[68px] top-8 grid place-items-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-600/40">
              <GraduationCap size={22} className="text-white" />
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/25 text-green-400 text-xs font-semibold">
                <CircleDot size={12} /> Currently Pursuing
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
              B.Tech — Computer Science and Engineering
            </h3>
            <p className="text-blue-400 font-medium mb-4 text-sm sm:text-base">
              Specialization: Artificial Intelligence and Machine Learning
            </p>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-500/5 border border-blue-500/15">
                <Building2 size={18} className="text-blue-400 shrink-0" />
                <div>
                  <p className="text-gray-500 text-xs">Institution</p>
                  <p className="text-gray-200 text-sm font-medium">Lovely Professional University</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-500/5 border border-blue-500/15">
                <BookOpen size={18} className="text-blue-400 shrink-0" />
                <div>
                  <p className="text-gray-500 text-xs">Field</p>
                  <p className="text-gray-200 text-sm font-medium">CSE with AI & ML Specialization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
