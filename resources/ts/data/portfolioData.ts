import { Experience, Education, Organization, Certification, Skill, ProfileData, Project } from '../types/portfolio';

export const profileData: ProfileData = {
  name: "Mohamad Rizki Adiansyah",
  title: "IT Development | Informatics Engineering Graduate",
  summary: "A Informatics Engineering graduate from Gunadarma University with a strong enthusiasm for learning and a commitment to continuous growth. Brings over one year of professional internship experience, with the ability to adapt to diverse tasks and organizational needs. Experienced in collaborative work environments, equipped with effective communication skills, and ready to contribute across various roles and professional challenges.",
  contact: {
    address: "Pesanggrahan, South Jakarta City, Jakarta",
    phone: "085691912135",
    email: "rizkiadiansyah890@gmail.com",
    linkedin: "linkedin.com/in/rizkiadiansyah/",
    github: "github.com/rizkiadiansyah",
    instagram: "instagram.com/rizkiadiansyahh"
  }
};

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "BPM (Baramulti Project Monitoring)",
    description: "A comprehensive web-based platform for project scheduling, financial monitoring, documentation, and real-time approvals. Developed for the Business Development & Investment Department.",
    technologies: ["PHP","PHPRunner", "MySQL", "JavaScript", "Bootstrap"],
    category: "Web Application",
    featured: true
  },
  {
    id: "proj-2",
    title: "SIMPER (Sistem Pengajuan SIM Perusahaan)",
    description: "Web application to manage and streamline company driver license submissions for the Health and Safety (HSE) Department.",
    technologies: ["PHP","PHPRunner", "MySQL", "JavaScript", "Bootstrap"],
    category: "Web Application",
    featured: true
  },
  {
    id: "proj-3",
    title: "ERP BAMS (Baramulti Asset Management System)",
    description: "Integrated asset management system designed to enhance operational efficiency across the organization.",
    technologies: ["PHP","PHPRunner", "MySQL", "JavaScript", "Bootstrap"],
    category: "Web Application",
    featured: true
  },
  {
    id: "proj-4",
    title: "Depublic Ticketing API",
    description: "RESTful API service for concert and event ticket purchasing platform. Built as capstone project during MSIB program with 90/100 score.",
    technologies: ["Golang", "PostgreSQL", "Redist", "REST API"],
    github: "gitlab.com/mrafliramadhani21/depublic",
    category: "Backend API",
    featured: true
  },
  {
    id: "proj-5",
    title: "YOLOv8 Grape Disease Detection",
    description: "Android-based application implementing YOLOv8 for detecting diseases in grape plants. Undergraduate thesis project.",
    technologies: ["Python", "YOLOv8", "TensorFlow", "Android", "Kotlin"],
    github: "gitlab.com/rizkiadiansyahh/grapeleafdisease",
    category: "Machine Learning And Mobile Application",
    featured: true
  },
  {
    id: "proj-6",
    title: "Smart Door Security System",
    description: "IoT security system using passcode authentication based on Arduino Uno for smart door access control.",
    technologies: ["Arduino", "C++", "IoT", "Electronics"],
    category: "IoT",
    featured: false
  }
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    period: "January 2026 - Present",
    title: "IT Development Officer",
    company: "PT Wahana Bara Sentosa (BaramultiGroup)",
    description: [
      "Developed and maintained web-based applications to support business operations and internal process automation.",
      "Analyzed user requirements and translated them into functional system features with efficient database design.",
      "Performed system testing, debugging, and optimization to ensure application performance, security, and reliability."
    ]
  },
  {
    id: "exp-2",
    period: "June 2024 - December 2025",
    title: "Intern IT Development",
    company: "PT Mitrabara Adiperdana Tbk (BaramultiGroup)",
    description: [
      "Built BPM (Baramulti Project Monitoring), a web-based platform proposed by the Business Development & Investment Department for project scheduling, financial monitoring, documentation, and real-time approvals.",
      "Developed SIMPER (Sistem Pengajuan SIM Perusahaan), a web application requested by the Health and Safety (HSE) Department to manage and streamline company driver license submissions.",
      "Contributed to the development of ERP BAMS (Baramulti Asset Management System) as an integrated asset management system to enhance operational efficiency."
    ]
  },
  {
    id: "exp-3",
    period: "January 2023 - January 2024",
    title: "Public Relations Staff",
    company: "BEM FTI Gunadarma University",
    description: [
      "Strategically manage and maintain strong relationships with key stakeholders to support organizational objectives.",
      "Actively strengthen and uphold the positive reputation of BEM FTI UG through effective communication initiatives.",
      "Represent BEM FTI UG as an official delegate in collaborations and engagements with external partners."
    ]
  }
];

export const education: Education[] = [
  {
    id: "edu-1",
    period: "September 2021 - September 2025",
    institution: "Gunadarma University",
    degree: "Bachelor's Degree in Informatics",
    details: [
      "GPA: 3.72 / 4.0",
      "Thesis: IMPLEMENTASI YOLOV8 UNTUK DETEKSI PENYAKIT TANAMAN ANGGUR BERBASIS ANDROID",
      "Scientific Writing: PERANCANGAN SISTEM KEAMANAN PINTU CERDAS MENGGUNAKAN PASSCODE BERBASIS ARDUINO UNO"
    ]
  }
];

export const organizations: Organization[] = [
  {
    id: "org-1",
    date: "25 May 2023",
    title: "Head of Public Relations",
    organization: "Ruang Ekspresi",
    description: [
      "Leading the Public Relations, Publication, and Documentation division in planning and implementing event communication strategies.",
      "Managing publications and documentation of art activities featuring music, dance, and other art performances.",
      "Coordinating with committees and related parties to ensure the smooth dissemination of event information."
    ]
  },
  {
    id: "org-2",
    date: "7 March - 10 March 2023",
    title: "Public Relations Staff",
    organization: "Gunadarma Mengabdi",
    description: [
      "Served as a member of the Public Relations, Publication, and Documentation division, managing event communication and documentation.",
      "Acted as the Master of Ceremony for the opening and closing sessions of the Gunadarma Mengabdi program.",
      "Supported student community service activities focused on public facility development and elementary school education."
    ]
  }
];

export const certifications: Certification[] = [
  {
    id: "cert-1",
    date: "24 June 2025",
    title: "Programmer Occupation Certification",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    description: [
      "Certified as competent in applying program specifications and writing clean, maintainable code in accordance with industry standards and best practices.",
      "Demonstrated proficiency in structured and object-oriented programming, utilizing libraries and reusable components effectively.",
      "Experienced in database access management, code documentation, debugging processes, and unit testing implementation."
    ]
  },
  {
    id: "cert-2",
    date: "February 2024 - August 2024",
    title: "MSIB Program Golang Backend Developer with Computer Vision & AI",
    issuer: "MIKTI (Masyarakat Industri Kreatif Teknologi Informasi dan Komunikasi Indonesia)",
    description: [
      "Completed the MSIB program focused on backend development using Golang with exposure to Computer Vision and Artificial Intelligence.",
      "Achieved an average final score of 90/100 across program assessments.",
      "Developed a capstone project: Depublic Ticketing API, a RESTful service for concert and event ticket purchasing."
    ]
  }
];


export const skills: Skill[] = [
  {
    category: "Programming Languages",
    items: ["PHP", "Golang", "HTML", "CSS", "JavaScript"]
  },
  {
    category: "Database Management",
    items: ["MySQL", "MariaDB"]
  },
  {
    category: "Version Control",
    items: ["Git"]
  },
  {
    category: "Backend Development",
    items: ["RESTful API", "Web Services"]
  },
  {
    category: "Microsoft Office",
    items: ["Word", "Excel", "PowerPoint", "Power BI"]
  },
  {
    category: "Soft Skills",
    items: ["Critical Thinking", "Problem Solving", "Team Leadership", "Mentoring", "Social Media Management"]
  }
];