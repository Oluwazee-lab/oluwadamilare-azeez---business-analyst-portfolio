import React from 'react';
import Section from './Section';
import { EDUCATION, CERTIFICATIONS } from '../constants';
import { GraduationCap, Award } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <Section id="education" className="bg-white dark:bg-slate-950">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Education Column */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
            <GraduationCap className="text-accent" />
            Education
          </h3>
          <div className="space-y-8 relative before:absolute before:left-3.5 before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800">
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="relative pl-12">
                <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center z-10 transition-colors">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600"></div>
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">{edu.degree}</h4>
                <p className="text-slate-500 dark:text-slate-400">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Column */}
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
            <Award className="text-accent" />
            Certifications
          </h3>
          <div className="grid gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="p-6 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-between hover:shadow-md transition-all">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{cert.name}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{cert.provider}</p>
                </div>
                <Award className="text-slate-300 dark:text-slate-600" size={32} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Education;