import { Target, Eye, Sparkles, FileText, Eye as EyeIcon, Download } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '@/data/content';

export default function CareerGoal() {
  return (
    <section id="career-goal" className="relative py-24 px-5 sm:px-8">
      <div className="glow-orb w-[400px] h-[400px] bg-blue-600/12 top-1/4 right-[-150px] animate-glow" />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading eyebrow="Where I'm Headed" title="Career" highlight="Goal" />

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Career goal */}
          <div className="reveal glass-card glass-card-hover rounded-2xl p-8">
            <div className="grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-600/30 mb-5">
              <Target size={26} className="text-white" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-3">My Career Goal</h3>
            <p className="text-gray-300 leading-relaxed">
              Become a skilled <span className="text-blue-300 font-medium">Front-End Developer</span> and build
              modern, responsive and user-friendly web applications while combining{' '}
              <span className="text-blue-300 font-medium">AI/ML</span> with web technologies.
            </p>
          </div>

          {/* Value proposition */}
          <div className="reveal glass-card glass-card-hover rounded-2xl p-8">
            <div className="grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-600/30 mb-5">
              <Sparkles size={26} className="text-white" />
            </div>
            <h3 className="font-display text-xl font-bold text-white mb-3">Value Proposition</h3>
            <p className="text-gray-300 leading-relaxed">
              A motivated <span className="text-blue-300 font-medium">CSE AI/ML student</span> developing strong
              programming, web development and problem-solving skills, with an interest in creating meaningful
              technology projects.
            </p>
          </div>
        </div>

        {/* CV / Resume area */}
        <div className="reveal glass-card rounded-2xl p-7 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/10 border border-blue-500/25">
              <FileText size={20} className="text-blue-400" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">CV / Resume</h3>
              <p className="text-gray-500 text-sm">View or download my CV below.</p>
            </div>
          </div>

          {/* CV preview card */}
          <div className="relative rounded-xl bg-gradient-to-br from-[#0e1628] to-[#0a1020] border border-blue-500/25 p-10 flex flex-col items-center justify-center text-center min-h-[180px] overflow-hidden">
            <div className="absolute inset-0 hero-grid opacity-25" />
            <div className="relative z-10 grid place-items-center w-16 h-16 rounded-2xl bg-blue-500/15 border border-blue-500/25 mb-4">
              <FileText size={30} className="text-blue-400" />
            </div>
            <p className="relative z-10 text-gray-400 text-sm max-w-md">
              My CV is available to view and download below.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href={profile.cvLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm"
              aria-label="View CV"
            >
              <EyeIcon size={18} /> View CV
            </a>
            <a
              href={profile.cvDownloadLink}
              download
              className="btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm"
              aria-label="Download CV"
            >
              <Download size={18} /> Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
