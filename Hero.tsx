import { FolderGit2, Mail, Eye, Download, Github, Linkedin, ArrowRight, Sparkles } from 'lucide-react';
import { profile } from '@/data/content';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 hero-grid opacity-60" />
      <div className="glow-orb w-[500px] h-[500px] bg-blue-600/20 top-[-100px] right-[-100px] animate-glow" />
      <div className="glow-orb w-[400px] h-[400px] bg-blue-500/15 bottom-[-80px] left-[-80px] animate-glow" style={{ animationDelay: '2s' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#060a14]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-3xl">
          <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-sm font-medium mb-6">
            <Sparkles size={15} />
            Available for Internship Opportunities
          </div>

          <h1 className="animate-fade-in-up font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-5" style={{ animationDelay: '0.1s' }}>
            Hi, I'm{' '}
            <span className="gradient-text">{profile.name}</span>
          </h1>

          <p className="animate-fade-in-up text-lg sm:text-xl text-blue-300 font-medium mb-5" style={{ animationDelay: '0.2s' }}>
            {profile.tagline}
          </p>

          <p className="animate-fade-in-up text-base sm:text-lg text-gray-400 leading-relaxed max-w-2xl mb-9" style={{ animationDelay: '0.3s' }}>
            {profile.description}
          </p>

          {/* Buttons */}
          <div className="animate-fade-in-up flex flex-wrap gap-3 mb-8" style={{ animationDelay: '0.4s' }}>
            <a
              href="#projects"
              className="btn-primary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm"
            >
              <FolderGit2 size={18} /> View My Projects
            </a>
            <a
              href="#contact"
              className="btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm"
            >
              <Mail size={18} /> Contact Me
            </a>
            <a
              href={profile.cvLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold text-sm"
              aria-label="View CV"
            >
              <Eye size={18} /> View CV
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

          {/* Socials */}
          <div className="animate-fade-in-up flex items-center gap-4" style={{ animationDelay: '0.5s' }}>
            <span className="text-gray-500 text-sm">Connect with me:</span>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/25 text-gray-300 hover:text-white hover:border-blue-500/60 hover:-translate-y-1 transition-all"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/25 text-gray-300 hover:text-white hover:border-blue-500/60 hover:-translate-y-1 transition-all"
              aria-label="GitHub profile"
            >
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-blue-400 transition-colors animate-float"
        aria-label="Scroll to About section"
      >
        <ArrowRight size={22} className="rotate-90" />
      </a>
    </section>
  );
}
