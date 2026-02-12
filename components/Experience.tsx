import React from 'react';
import Section from './Section';
import { EXPERIENCE } from '../constants';
import { Calendar, MapPin, Building2 } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <Section 
      id="experience" 
      title="Professional Experience" 
      subtitle="A track record of delivering high-impact solutions across major enterprises."
      className="bg-slate-50 dark:bg-slate-950/50"
    >
      <div className="space-y-8">
        {EXPERIENCE.map((job) => (
          <div 
            key={job.id} 
            className="group relative bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-accent dark:group-hover:text-accent transition-colors">
                  {job.role}
                </h3>
                <div className="flex items-center gap-2 mt-2 text-slate-600 dark:text-slate-300 font-medium">
                  <Building2 size={18} />
                  <span>{job.company}</span>
                </div>
              </div>
              
              <div className="flex flex-col items-start md:items-end gap-2 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 px-3 py-1 rounded-full transition-colors">
                  <Calendar size={14} />
                  <span>{job.period}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={14} />
                  <span>{job.location}</span>
                </div>
              </div>
            </div>

            <p className="text-slate-600 dark:text-slate-300 italic mb-6 border-l-4 border-slate-200 dark:border-slate-700 pl-4 py-1 transition-colors">
              {job.description}
            </p>

            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Key Achievements</h4>
              <ul className="space-y-3">
                {job.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0"></span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Experience;