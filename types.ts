export interface Job {
  id: string;
  company: string;
  role: string;
  location: string;
  period: string;
  description: string;
  achievements: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year?: string;
}

export interface Certification {
  id: string;
  name: string;
  provider: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}