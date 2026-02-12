import React from 'react';
import Section from './Section';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <Section 
      id="skills" 
      title="Technical Proficiency" 
      subtitle="Leveraging modern tools and methodologies to drive efficiency."
      className="bg-slate-900"
      dark
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {SKILLS.map((category) => (
          <div key={category.title}>
            <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-2">
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill) => (
                <div 
                  key={skill}
                  className="px-4 py-3 bg-slate-800 rounded-lg text-slate-200 border border-slate-700 hover:border-accent hover:text-white transition-colors cursor-default"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      {/* Visual divider/accent */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 text-center opacity-30">
        <div className="text-4xl font-bold text-white">Jira</div>
        <div className="text-4xl font-bold text-white">SQL</div>
        <div className="text-4xl font-bold text-white">PowerBI</div>
        <div className="text-4xl font-bold text-white">D365</div>
      </div>
    </Section>
  );
};

export default Skills;