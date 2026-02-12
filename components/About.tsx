import React from 'react';
import Section from './Section';
import { PERSONAL_INFO } from '../constants';
import { CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    "5+ Years Experience",
    "Certified CBAP",
    "Digital Transformation",
    "Data Migration"
  ];

  return (
    <Section id="about" className="bg-white dark:bg-slate-950">
      <div className="flex flex-col md:flex-row gap-12 items-start">
        <div className="md:w-1/3">
          <div className="aspect-[4/5] bg-slate-200 dark:bg-slate-800 rounded-2xl overflow-hidden relative shadow-inner">
             {/* Placeholder for Profile Image */}
             <img 
               src="https://picsum.photos/400/500?grayscale" 
               alt="Oluwadamilare Azeez" 
               className="w-full h-full object-cover mix-blend-multiply opacity-90 dark:opacity-70"
             />
             <div className="absolute inset-0 bg-slate-900/10 dark:bg-slate-900/30"></div>
          </div>
        </div>
        
        <div className="md:w-2/3">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">About Me</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
            {PERSONAL_INFO.summary}
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {highlights.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <CheckCircle2 className="text-accent w-6 h-6 flex-shrink-0" />
                <span className="font-medium text-slate-800 dark:text-slate-200">{item}</span>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 transition-colors">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Focus Industries</h3>
            <div className="flex flex-wrap gap-2">
              {['Manufacturing', 'Finance', 'Supply Chain', 'Operations'].map((ind) => (
                <span key={ind} className="px-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-sm text-slate-600 dark:text-slate-300 transition-colors">
                  {ind}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;