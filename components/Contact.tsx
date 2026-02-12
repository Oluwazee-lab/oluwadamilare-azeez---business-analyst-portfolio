import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const Contact: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's work together.</h2>
            <p className="text-slate-400 text-lg max-w-md mb-8">
              I'm currently available for freelance projects and full-time roles. If you're interested in leveraging my skills for your next project, get in touch.
            </p>
          </div>

          <div className="flex flex-col gap-6 justify-center">
            <a 
              href={`mailto:${PERSONAL_INFO.email}`} 
              className="group flex items-center gap-4 p-6 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Email Me</p>
                <p className="text-lg font-medium">{PERSONAL_INFO.email}</p>
              </div>
            </a>

            <div className="group flex items-center gap-4 p-6 bg-slate-800 rounded-2xl">
              <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-accent">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Call Me</p>
                <p className="text-lg font-medium">{PERSONAL_INFO.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-6 bg-slate-800 rounded-2xl">
              <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-accent">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Location</p>
                <p className="text-lg font-medium">{PERSONAL_INFO.location}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
          >
            Back to Top <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Contact;