import { useState } from 'react';
import { Mail, User, MessageSquare, Send, Github, Linkedin, CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '@/data/content';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="relative py-24 px-5 sm:px-8 bg-[#0a1020]/40">
      <div className="glow-orb w-[350px] h-[350px] bg-blue-600/12 top-0 left-1/2 -translate-x-1/2 animate-glow" />
      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeading
          eyebrow="Let's Connect"
          title="Get In" highlight="Touch"
          subtitle="Have an opportunity or just want to say hello? Send me a message and I'll get back to you."
        />

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Contact info */}
          <div className="reveal lg:col-span-2 flex flex-col gap-4">
            <div className="glass-card rounded-2xl p-6">
              <div className="grid place-items-center w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/25 mb-3">
                <Mail size={20} className="text-blue-400" />
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Email</p>
              <a href={`mailto:${profile.email}`} className="text-gray-200 font-medium hover:text-blue-300 transition-colors break-all">
                {profile.email}
              </a>
            </div>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover rounded-2xl p-6 group"
            >
              <div className="grid place-items-center w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/25 mb-3 group-hover:bg-blue-500/25 transition-colors">
                <Linkedin size={20} className="text-blue-400" />
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">LinkedIn</p>
              <p className="text-gray-200 font-medium text-sm break-all">Prince Kumar Choudhary</p>
              <p className="text-blue-400 text-xs mt-1">Open profile in new tab →</p>
            </a>

            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover rounded-2xl p-6 group"
            >
              <div className="grid place-items-center w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-500/25 mb-3 group-hover:bg-blue-500/25 transition-colors">
                <Github size={20} className="text-blue-400" />
              </div>
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">GitHub</p>
              <p className="text-gray-200 font-medium text-sm break-all">@princeKumar687</p>
              <p className="text-blue-400 text-xs mt-1">Open profile in new tab →</p>
            </a>
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="reveal lg:col-span-3 glass-card rounded-2xl p-7 sm:p-8">
            <div className="mb-5">
              <label htmlFor="name" className="block text-gray-300 text-sm font-medium mb-2">
                Name
              </label>
              <div className="relative">
                <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#0e1628] border border-blue-500/15 text-white placeholder-gray-500 focus:border-blue-500/50 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="mb-5">
              <label htmlFor="email" className="block text-gray-300 text-sm font-medium mb-2">
                Email
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#0e1628] border border-blue-500/15 text-white placeholder-gray-500 focus:border-blue-500/50 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-gray-300 text-sm font-medium mb-2">
                Message
              </label>
              <div className="relative">
                <MessageSquare size={18} className="absolute left-3.5 top-4 text-gray-500" />
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#0e1628] border border-blue-500/15 text-white placeholder-gray-500 focus:border-blue-500/50 focus:outline-none transition-colors resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-semibold text-sm w-full sm:w-auto"
            >
              {sent ? (
                <>
                  <CheckCircle2 size={18} /> Message Sent!
                </>
              ) : (
                <>
                  <Send size={18} /> Send Message
                </>
              )}
            </button>

            {sent && (
              <p className="text-green-400 text-sm mt-4 flex items-center gap-2">
                <CheckCircle2 size={16} /> Thank you! Your message has been prepared. Connect the form to a backend to deliver it.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
