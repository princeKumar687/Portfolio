import { FolderGit2, Cpu, ExternalLink, Sun } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { project } from '@/data/content';

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 px-5 sm:px-8 bg-[#0a1020]/40">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="Things I've Built"
          title="My" highlight="Projects"
          subtitle="Academic and hardware projects that blend engineering fundamentals with practical problem solving."
        />

        <div className="reveal glass-card glass-card-hover rounded-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Visual panel */}
            <div className="relative min-h-[260px] lg:min-h-full bg-gradient-to-br from-[#0e1628] to-[#0a1020] p-8 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 hero-grid opacity-40" />
              <div className="glow-orb w-[200px] h-[200px] bg-blue-500/20 top-4 right-4 animate-glow" />
              <div className="relative z-10 text-center">
                <div className="grid place-items-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-xl shadow-blue-600/40 mb-4 mx-auto animate-float">
                  <Sun size={36} className="text-white" />
                </div>
                <p className="text-blue-300 font-display font-semibold text-sm tracking-wide uppercase">
                  Eco-Friendly Smart System
                </p>
              </div>
            </div>

            {/* Content panel */}
            <div className="p-7 sm:p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-xs font-semibold">
                  <Cpu size={12} /> Hardware Project
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{project.description}</p>

              <p className="text-gray-300 font-semibold text-sm mb-3">Technologies & Components</p>
              <div className="flex flex-wrap gap-2 mb-7">
                {project.components.map((comp) => (
                  <span
                    key={comp}
                    className="px-3 py-1.5 rounded-lg bg-blue-500/8 border border-blue-500/20 text-gray-300 text-xs font-medium"
                  >
                    {comp}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm"
                aria-label="View Sun Volt Energy System project presentation (opens in new tab)"
              >
                <FolderGit2 size={18} /> View Project
                <ExternalLink size={15} className="opacity-70" />
              </a>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
