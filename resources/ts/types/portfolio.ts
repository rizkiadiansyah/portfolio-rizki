export interface Experience {
  id: string;
  period: string;
  title: string;
  company: string;
  description: string[];
}

export interface Education {
  id: string;
  period: string;
  institution: string;
  degree: string;
  details: string[];
}

export interface Organization {
  id: string;
  date: string;
  title: string;
  organization: string;
  description: string[];
}

export interface Certification {
  id: string;
  date: string;
  title: string;
  issuer: string;
  description: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
  category: string;
  featured: boolean;
}

export interface ProfileData {
  name: string;
  title: string;
  summary: string;
  contact: {
    address: string;
    phone: string;
    email: string;
    linkedin: string;
    github: string;
    instagram: string;
  };
}
