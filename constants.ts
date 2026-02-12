import { Job, Education, Certification, SkillCategory } from './types';
import { Mail, Phone, MapPin, Linkedin, Download } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Oluwadamilare Azeez",
  role: "Business Analyst",
  location: "United Kingdom",
  phone: "07920462704",
  email: "contact@oluwadamilare.com", // Placeholder based on instructions to create portfolio
  summary: "Certified Business Analyst Professional with 5+ years of experience, recognized for being results-driven and detail-oriented. Specialized in digital transformation, process improvement, and data migration projects across manufacturing, finance, supply chain, and operations. Proven track record in delivering business-aligned digital solutions that generate measurable ROI."
};

export const EXPERIENCE: Job[] = [
  {
    id: "bosch",
    company: "Bosch (UK)",
    role: "Business Analyst - Microsoft Dynamics 365 ERP Implementation",
    location: "United Kingdom",
    period: "Oct 2023 - Present",
    description: "Successfully leading the implementation of Microsoft Dynamics 365 ERP system to streamline end-to-end business processes across finance, supply chain, sales, and operations.",
    achievements: [
      "Facilitated workshops with key stakeholders to identify business development opportunities and retention strategies.",
      "Documented frameworks for modifications and web application queries.",
      "Mapped 'AS IS' and 'TO BE' process flows for customer inquiries and order collection.",
      "Ensured data governance compliance by reviewing customer records and contact frequency.",
      "Collaborated with Architects on solution design documents.",
      "Managed product backlog and prioritized items for project delivery in an Agile environment.",
      "Conducted UAT sessions and provided training to business users."
    ]
  },
  {
    id: "gxo",
    company: "GXO",
    role: "Business Analyst – Microsoft Dynamics 365 Finance & Operations Implementation",
    location: "United Kingdom",
    period: "Feb 2022 - Oct 2023",
    description: "Delivered end-to-end implementation of Microsoft Dynamics 365 F&O ERP system streamlining financial management and supply chain processes.",
    achievements: [
      "Conducted As-Is process reviews, Gap Analysis, and To-Be design to drive operational efficiency.",
      "Performed data analysis using SQL, ensuring data quality for financial reporting.",
      "Implemented operational changes in KYC processes, reducing waste and enhancing compliance.",
      "Partnered with testing teams to translate requirements into test plans.",
      "Provided support to BAU teams through training material development.",
      "Worked closely with Product Owners to keep development within scope and budget."
    ]
  },
  {
    id: "jlr",
    company: "Jaguar Land Rover (Automotive)",
    role: "Business Analyst – Salesforce CRM Implementation",
    location: "United Kingdom",
    period: "Mar 2019 - Feb 2022",
    description: "Led the successful implementation of a Salesforce CRM system integrated with core business applications to optimize sales, marketing, and customer service operations.",
    achievements: [
      "Gathered functional and non-functional requirements for CRM and Sales Planning.",
      "Managed senior stakeholder communication and expectations.",
      "Accountable for end-to-end design, build, and test deliverables.",
      "Led the production of Project Business Requirements and Operational Design.",
      "Designed meaningful reports using Power BI for data-driven decision making.",
      "Liaised with internal teams to coordinate data flow between Revenue and Product Marketing."
    ]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: "Core Competencies",
    skills: [
      "Process Improvement",
      "Business Analysis",
      "Requirements Management",
      "SDLC (Waterfall & Agile)",
      "Strategy Analysis",
      "Project Planning & Execution",
      "Stakeholder Management",
      "User Acceptance Testing (UAT)",
      "Gap Analysis"
    ]
  },
  {
    title: "Tools & Technologies",
    skills: [
      "Microsoft Dynamics 365",
      "Salesforce CRM",
      "Jira & Confluence",
      "Power BI",
      "SQL",
      "MS Visio & Lucid Chart",
      "BPMN",
      "Azure DevOps",
      "Miro",
      "Balsamiq"
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    id: "msc",
    degree: "MSc Business Management",
    institution: "Edge Hill University"
  },
  {
    id: "bsc",
    degree: "Agricultural Extension and Rural Development",
    institution: "Lautech"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cbap",
    name: "CBAP (Certified Business Analysis Professional)",
    provider: "IIBA"
  },
  {
    id: "scrum",
    name: "Professional Scrum Master",
    provider: "Scrum.org"
  }
];

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];