import { Award, ExternalLink, FileText } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { certificates } from '@/data/content';

export default function Certificates() {
  return (
    <section id="certificates" className="relative py-24 px-5 sm:px-8 bg-[#0a1020]/40">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="My Credentials"
          title="Certificates"
          subtitle="Certificates I've earned through coursework and self-learning. Certificate links will be added soon."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="reveal glass-card glass-card-hover rounded-2xl p-6 flex flex-col"
              style={{ transitionDelay: `${idx * 60}ms` }}
            >
              {/* Visual */}
              <div className="relative rounded-xl bg-gradient-to-br from-[#0e1628] to-[#0a1020] border border-blue-500/15 p-6 mb-5 flex items-center justify-center min-h-[140px] overflow-hidden">
                <div className="absolute inset-0 hero-grid opacity-30" />
                <div className="glow-orb w-[120px] h-[120px] bg-blue-500/15 top-2 right-2 animate-glow" />
                <div className="relative z-10 text-center">
                  <div className="grid place-items-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-600/30 mb-3 mx-auto">
                    <Award size={28} className="text-white" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-blue-300 text-xs font-semibold uppercase tracking-wide">
                    <FileText size={12} /> Certificate
                  </span>
                </div>
              </div>

              <h3 className="font-display text-lg font-bold text-white mb-5 text-center flex-1 flex items-center justify-center">
                {cert.title}
              </h3>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-white font-semibold text-sm w-full"
                aria-label={`View ${cert.title} certificate in a new tab`}
              >
                <Award size={16} /> View Certificate
                <ExternalLink size={13} className="opacity-70" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
