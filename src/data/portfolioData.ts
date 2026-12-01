export interface SocialProfile {
  name: string;
  url: string;
  label: string;
  key: 'linkedin' | 'github' | 'kaggle' | 'tableau' | 'credly' | 'mygwork';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  url: string;
  tags: string[];
  description: string;
}

export interface VerifiedSkill {
  name: string;
  url: string;
}

export interface MembershipItem {
  organization: string;
  role: string;
  url: string;
}

export interface BadgeItem {
  id: string;
  imageUrl: string;
  title: string;
  issuer: string;
}

export interface CertificateLink {
  title: string;
  issuer: string;
  url: string;
}

export interface EducationItem {
  institution: string;
  qualification: string;
  focus: string;
}

export const LINKEDIN_URL = 'https://www.linkedin.com/in/emmahicks01';

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/emma-on-github',
    label: 'GitHub profile',
    key: 'github',
  },
  {
    name: 'Kaggle',
    url: 'https://www.kaggle.com/emmahicks',
    label: 'Kaggle profile',
    key: 'kaggle',
  },
  {
    name: 'Tableau Public',
    url: 'https://public.tableau.com/app/profile/emmahicks/viz/InteractiveOSINTOperationsFramework/Dashboard1',
    label: 'Tableau Public interactive dashboard',
    key: 'tableau',
  },
  {
    name: 'Credly',
    url: 'https://www.credly.com/users/emma-louise-hicks',
    label: 'Credly digital credentials',
    key: 'credly',
  },
  {
    name: 'myGwork',
    url: 'https://www.mygwork.com/en/members/professionals/emma-hicks/detail',
    label: 'myGwork professional profile',
    key: 'mygwork',
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'sql-path-assessment',
    index: '01',
    title: 'SQL Path Assessment',
    url: 'https://sql-path-assessment.vercel.app',
    tags: ['Google AI Studio', 'SQLite WebAssembly', 'GitHub', 'Vercel'],
    description:
      'Built with Google AI Studio, version-controlled via GitHub, and deployed on Vercel: SQL Path is a free training and certification studio. Running client-side via SQLite WebAssembly (sql.js) with zero backend user storage, it offers 18 interactive lessons across a live relational database, an in-browser SQL editor with automated result validation, and selectable single-level or full 15 challenge exams that deterministically grade queries against reference outputs and render Beginner, Intermediate, Advanced, or Complete All-3-Tiers PDF certificates locally.',
  },
  {
    id: 'python-path-assessment',
    index: '02',
    title: 'Python Path Assessment',
    url: 'https://python-path-assessment.vercel.app',
    tags: ['Google AI Studio', 'Pyodide WebAssembly', 'GitHub', 'Vercel'],
    description:
      'Built with Google AI Studio, version-controlled via GitHub, and deployed on Vercel: Python Path is a free training and certification studio. Running client-side via Pyodide WebAssembly with zero data storage, it offers 18 interactive lessons, a filterable syntax cheat sheet, and selectable single-level or full 15 challenge exams with hidden assert validation that render high-resolution Beginner, Intermediate, Advanced, or Complete All 3 Tiers PDF certificates locally.',
  },
  {
    id: 'trans-signpost-uk',
    index: '03',
    title: 'Trans Signpost UK',
    url: 'https://trans-signpost-uk.vercel.app',
    tags: ['Google AI Studio', 'GitHub', 'Vercel'],
    description:
      'Built with Google AI Studio, version-controlled via GitHub, and deployed on Vercel: an independent, calm, mobile-first static resource hub for transgender people in the UK. It provides plain-English, scannable signposting grounded in UK legislation, NHS commissioning pathways, GOV.UK procedures, and established UK charities without adverts, user tracking, databases, or backend servers.',
  },
  {
    id: 'trans-thrive',
    index: '04',
    title: 'Trans Thrive',
    url: 'https://trans-thrive.vercel.app',
    tags: ['Google AI Studio', 'GitHub', 'Vercel'],
    description:
      'Built with Google AI Studio, version-controlled via GitHub, and deployed on Vercel: An uplifting, privacy-first monthly digital magazine curating positive news, community milestones, art, media representation, and everyday joy for transgender and non-binary people.',
  },
];

export const CORE_SYSTEMS_EXPERTISE: {title: string; detail: string}[] = [
  {
    title: 'Management Information Systems (MIS)',
    detail: 'System administration, schema integrity, reporting workflows, and user access governance.',
  },
  {
    title: 'Customer Relationship Management (CRM)',
    detail: 'Database optimisation, segmentation accuracy, stakeholder reporting, and lifecycle tracking.',
  },
  {
    title: 'Financial Management Systems (FMS)',
    detail: 'Audit-ready financial records, ledger reconciliation support, and cross-system alignment.',
  },
  {
    title: 'Excel',
    detail: 'Complex analytical models, automated data cleansing, lookups, and executive reporting.',
  },
  {
    title: 'Data Governance & Accuracy',
    detail: '20 years upholding strict data quality, compliance, and reliability across regulated sectors.',
  },
];

export const VERIFIED_SKILLS: VerifiedSkill[] = [
  {name: 'SQL', url: 'https://verify.w3schools.com/1Q7AN4SS55'},
  {name: 'MySQL', url: 'https://verify.w3schools.com/1QIZLX68MZ'},
  {name: 'PostgreSQL', url: 'https://verify.w3schools.com/6BX5FGRN4'},
  {name: 'Python', url: 'https://verify.w3schools.com/1QEWNFSOT4'},
  {name: 'Pandas', url: 'https://verify.w3schools.com/1QPTSL8I0S'},
];

export const MEMBERSHIPS: MembershipItem[] = [
  {
    organization: 'BCS – The Chartered Institute for IT',
    role: 'Professional Member (MBCS)',
    url: 'https://www.bcs.org/find-a-bcs-member/',
  },
  {
    organization: 'DAMA UK – The Data Management Association',
    role: 'Member',
    url: 'https://www.dama-uk.org',
  },
];

export const DIGITAL_BADGES: BadgeItem[] = [
  {
    id: 'badge-1',
    imageUrl: 'https://github.com/user-attachments/assets/afd2f2a8-98a1-4f2f-a071-31ce52f8f9f8',
    title: 'Digital Certification Badge 1',
    issuer: 'Verified Digital Credential',
  },
  {
    id: 'badge-2',
    imageUrl: 'https://github.com/user-attachments/assets/71b34146-5e70-4a31-b228-1eb16a6622d3',
    title: 'Digital Certification Badge 2',
    issuer: 'Verified Digital Credential',
  },
  {
    id: 'badge-3',
    imageUrl: 'https://github.com/user-attachments/assets/d1e8885d-ff7a-4ab2-903b-d5aed1650390',
    title: 'Digital Certification Badge 3',
    issuer: 'Verified Digital Credential',
  },
  {
    id: 'badge-4',
    imageUrl: 'https://github.com/user-attachments/assets/8ebe6908-628f-4d10-bfd4-255a3cd78f70',
    title: 'Digital Certification Badge 4',
    issuer: 'Verified Digital Credential',
  },
];

export const COURSERA_CERTIFICATES: CertificateLink[] = [
  {
    title: 'Google Cloud Generative AI Leader Professional Certificate',
    issuer: 'Google Cloud · Coursera',
    url: 'https://coursera.org/share/a645fcca5e74f351ff3f4346fd51ff17',
  },
  {
    title: 'Google Cloud Digital Leader Professional Certificate',
    issuer: 'Google Cloud · Coursera',
    url: 'https://coursera.org/share/e941f6c100169833688ee4e5adbe9a7d',
  },
  {
    title: 'Google AI Professional Certificate',
    issuer: 'Google · Coursera',
    url: 'https://coursera.org/share/b6b687cacdcd0dc4fcffa5339ce25950',
  },
  {
    title: 'AWS Generative AI Applications Professional Certificate',
    issuer: 'Amazon Web Services · Coursera',
    url: 'https://coursera.org/share/c9f9815dbf9f3bfe963a65496c9eebb5',
  },
];

export const ACCA_CERTIFICATES: string[] = [
  'Certificate in Sustainability Frameworks and Ethics',
  'Certificate in Ethical Artificial Intelligence',
  'Certificate in FinTech for Finance and Business Leaders',
  'Certificate in Digital Innovation for Finance',
  'Certificate in Data Analytics',
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    institution: 'The Open University',
    qualification: 'Certificate in Computing and Mathematics',
    focus: 'Modules covered mathematics, data, computing and information.',
  },
  {
    institution: 'Oxford Brookes University',
    qualification: 'BA (Hons) Business and Management',
    focus:
      'Selected modules included Management Information Systems, Corporate Strategy, Financial Accounting, Operations Management, and Business Law.',
  },
];

export const PROSTATE_CANCER_UK = {
  logoUrl: 'https://github.com/user-attachments/assets/98d5fbc1-a6dc-4a9d-8546-eadd2db56f1b',
  url: 'https://prostatecanceruk.org',
  charityNumbers:
    'Prostate Cancer UK is a registered charity in England and Wales (1005541) and in Scotland (SC039332). Registered company 02653887.',
};
