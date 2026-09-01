import { Github, Linkedin, ArrowUp, Heart } from 'lucide-react';
import { profile, navLinks } from '@/data/content';

export default function Footer() {
  return (
    <footer className="relative border-t border-blue-500/10 bg-[#060a14] px-5 sm:px-8 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <a href="#home" className="font-display text-xl font-bold flex items-center gap-2.5 text-white mb-3">
              <span className="grid place-items-center w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white text-sm font-bold">
                {profile.initials}
              </span>
              {profile.name}
            </a>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {profile.tagline}
            </p>
          </div>

          {/* Quick links */}
          <div className="md:justify-self-center">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-gray-400 hover:text-blue-300 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div className="md:justify-self-end">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex items-center gap-3 mb-4">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="grid place-items-center w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 text-gray-300 hover:text-white hover:border-blue-500/50 hover:-translate-y-1 transition-all"
                aria-label="GitHub profile"
              >
                <Github size={20} />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="grid place-items-center w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 text-gray-300 hover:text-white hover:border-blue-500/50 hover:-translate-y-1 transition-all"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={20} />
              </a>
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="text-gray-400 hover:text-blue-300 text-sm transition-colors break-all"
            >
              {profile.email}
            </a>
          </div>
        </div>

        <div className="border-t border-blue-500/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm flex items-center gap-1.5">
            © Prince Kumar Choudhary
            <span className="text-gray-600">·</span>
            Built with <Heart size={13} className="text-blue-400 fill-blue-400" /> and React
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-300 text-sm transition-colors"
            aria-label="Back to top"
          >
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
