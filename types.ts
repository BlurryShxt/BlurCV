
export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  website: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  link?: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
}

export interface CVData {
  name: string;
  jobTitle: string;
  summary: string;
  contact: ContactInfo;
  experiences: Experience[];
  education: Education[];
  projects: Project[];
  skills: Skill[];
  languages: string[];
  certifications: string[];
}

export type ExportFormat = 'PDF' | 'DOCX' | 'TEXT';
