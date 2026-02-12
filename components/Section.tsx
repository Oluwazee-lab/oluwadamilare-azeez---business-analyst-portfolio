import React, { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, children, className = "", dark = false }) => {
  return (
    <section 
      id={id} 
      className={`py-20 transition-colors duration-300 ${
        dark 
          ? 'bg-slate-900 text-white' 
          : 'text-slate-900 dark:text-slate-50'
      } ${className}`}
    >
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        {(title || subtitle) && (
          <div className="mb-12 md:mb-16">
            {title && (
              <h2 className={`text-3xl md:text-4xl font-bold mb-4 tracking-tight ${dark ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={`text-lg md:text-xl max-w-2xl ${dark ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>
                {subtitle}
              </p>
            )}
            <div className={`h-1 w-20 mt-6 rounded ${dark ? 'bg-accent' : 'bg-slate-900 dark:bg-white'}`}></div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;