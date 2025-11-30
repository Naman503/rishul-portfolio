export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
}

export interface ProfessionalSummary {
  text: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  details?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface Achievement {
  title: string;
  description: string;
  year?: string;
}

export interface Experience {
  company: string;
  position: string;
  duration: string;
  responsibilities: string[];
}

export interface Skill {
  name: string;
  category: string;
}

export interface Reference {
  name: string;
  position: string;
  company: string;
  phone: string;
  note: string;
  recommendationLink?: string;
}

export const personalInfo: PersonalInfo = {
  name: "RISHUL BHASIN",
  title: "Chief Compliance Officer | Company Secretary | Corporate Legal & Governance Specialist",
  email: "rishul.bhasin1@gmail.com",
  phone: "+91 7860580419",
  linkedin: "linkedin.com/in/rishul-bhasin-a59470128"
};

export const professionalSummary: ProfessionalSummary = {
  text: "Company Secretary and Certified Compliance Professional with 5+ years of experience (including training) in BFSI, specializing in corporate compliance, regulatory affairs, and governance aligned with Companies Act, RBI/NHB, IRDAI, and related regulations. Proven track record in capital raising, investor due diligence, legal advisory, and compliance risk mitigation. Skilled in driving compliance excellence and governance improvements in fast growing financial institutions."
};

export const education: Education[] = [
  {
    degree: "Master's in Business Law (MBL)",
    institution: "NLSIU",
    year: "2025"
  },
  {
    degree: "Certified Banking Compliance Professional (CBCP)",
    institution: "IIBF & ICSI",
    year: "2025"
  },
  {
    degree: "M.Com (Business Policy & Corporate Governance)",
    institution: "IGNOU",
    year: "2022",
    details: "First Division"
  },
  {
    degree: "Company Secretary (ACS - 71074)",
    institution: "ICSI",
    year: "2020",
    details: "CS Professional, CS Executive, CS Foundation - AIR 15"
  },
  {
    degree: "B. Com",
    institution: "Delhi University, PGDAV College",
    year: "2018",
    details: "73.48%"
  }
];

export const certifications: Certification[] = [
  {
    name: "Master's in Business Law (MBL)",
    issuer: "NLSIU",
    year: "2025"
  },
  {
    name: "Certified Banking Compliance Professional (CBCP)",
    issuer: "IIBF & ICSI",
    year: "2025"
  },
  {
    name: "Company Secretary (ACS)",
    issuer: "ICSI",
    year: "2020"
  }
];

export const achievements: Achievement[] = [
  {
    title: "Vridhi's FY 2024-25 - Stellar Performance Award",
    description: "For strengthening the Compliance & Secretarial function.",
    year: "2024-25"
  },
  {
    title: "All India Rank (AIR) 15",
    description: "CS Foundation Examination, June 2016",
    year: "2016"
  },
  {
    title: "Member, Organizing Team",
    description: "MUDRA Finance Cell, PGDAV College"
  },
  {
    title: "100 marks in Commerce paper",
    description: "ISC Board examinations"
  }
];

export const experience: Experience[] = [
  {
    company: "Vridhi Finserv Home Finance Limited",
    position: "Chief Compliance Officer & Company Secretary",
    duration: "Mar 2023 – Present",
    responsibilities: [
      "Lead Compliance, Legal, and Secretarial framework aligned with Companies Act 2013, RBI Master Directions for HFCs, AML/KYC, IRDAI Corporate Agency Regulations, and other applicable laws.",
      "Raised ₹500+ crore across Series A, B1 & B2 funding rounds via a mix of CCPS and Equity; managed investor legal and regulatory due diligence, ensuring seamless coordination with PE legal teams.",
      "Drafted and reviewed key codes, policies and agreements including Shareholders' Agreements (SHA), Share Subscription Agreements (SSA), NDAs, vendor and insurance distribution contracts, ensuring regulatory compliance.",
      "Prepared and presented Annual Compliance Risk Assessment to Board and Risk Management Committee, identifying compliance gaps with actionable mitigation strategies.",
      "Handled NHB regulatory audit, coordinated responses to inspection observations, and implemented action points for strengthening compliance framework.",
      "Spearheaded Vridhi ESOP Plan 2024 implementation, securing Board and Shareholder approvals.",
      "Obtained IRDAI Corporate Agency License, expanding business into insurance distribution.",
      "Implemented TeamLease Compliance Tracker, streamlining monitoring and internal controls across departments.",
      "Manage Board and RBI-mandated committees (Audit, Risk, ALCO, Nomination & Remuneration, CSR, IT Strategy), ensuring accurate governance documentation and statutory filings.",
      "Oversee AML/KYC program effectiveness via transaction monitoring and staff training on regulatory compliance.",
      "Advise Board and Senior Management on regulatory trends, legal risk mitigation, and governance best practices.",
      "Lead Internal Audit and Compliance reviews; track audit findings and strengthen Compliance Monitoring Framework."
    ]
  },
  {
    company: "Bharat Re Insurance Brokers",
    position: "Sr. Executive – Secretarial and Liability Risks",
    duration: "Nov 2022 – Mar 2023",
    responsibilities: [
      "Managed Corporate Secretarial functions and drafted regulatory reports and resolutions.",
      "Analysed insurance policy wordings, claims, and legal suits; advised on liability risk and insurance solutions including D&O and Public Offering Insurance.",
      "Acted as a trusted advisor on the Liability risks faced by our clients."
    ]
  },
  {
    company: "STMicroelectronics India",
    position: "CS Trainee",
    duration: "Jul 2021 – Jul 2022",
    responsibilities: [
      "Ensured compliance with Companies Act, 2013 for Board and AGM meetings, filings, and CSR reporting.",
      "Supported RBI related compliances (FIRMS, FC-GPR, FC-TRS) and cross-border DI documentation.",
      "Assisted Merger and Amalgamation (M&A) processes under Section 230-232 of Companies Act, 2013.",
      "Set up Gratuity Fund and statutory registers, prepared IT and PAN applications.",
      "Conducted comparative financial analysis of global semiconductor companies."
    ]
  },
  {
    company: "Amit Gupta & Associates (Practicing Company Secretary)",
    position: "CS Trainee",
    duration: "Aug 2020 – Jul 2021",
    responsibilities: [
      "Filed annual/half yearly/quarterly compliances (AOC-4, MGT-7, PAS-6 etc.), drafted Board and AGM documents.",
      "Conducted legal research on IBC, SEBI, and Companies Act; assisted secretarial audits of listed companies.",
      "Managed company incorporations via SPICe+ portal of MCA."
    ]
  },
  {
    company: "Lexavant LLP",
    position: "Article Writing Intern",
    duration: "Sep 2020 – Oct 2020",
    responsibilities: [
      "Co-authored and reviewed legal articles on topics such as Copyright Registration in India, Setting up a Law Firm, and Post-COVID Business Planning, published on the firm's website."
    ]
  },
  {
    company: "Sharekhan",
    position: "Management Trainee",
    duration: "Jun 2018 – Jul 2018",
    responsibilities: [
      "Learned financial products and client survey methodologies; assisted in new mutual fund accounts and SIP onboarding."
    ]
  },
  {
    company: "IDBI Federal Life Insurance Co. Ltd",
    position: "Intern",
    duration: "Jan 2018 – Feb 2018",
    responsibilities: [
      "Studied BFSI fundamentals and AML/IRDAI regulations; completed IRDAI certification."
    ]
  }
];

export const skills: Skill[] = [
  { name: "Regulatory Compliance", category: "Core" },
  { name: "Corporate Governance", category: "Core" },
  { name: "AML/KYC", category: "Compliance" },
  { name: "Risk & Compliance Assessment", category: "Core" },
  { name: "Board Governance", category: "Governance" },
  { name: "Legal Advisory", category: "Legal" },
  { name: "Contract Drafting", category: "Legal" },
  { name: "Policy & Framework Development", category: "Core" },
  { name: "Capital Raising Support", category: "Finance" },
  { name: "Corporate Secretarial", category: "Core" }
];

export const references: Reference[] = [
  {
    name: "Mr. Vinod Goel",
    position: "Finance Director",
    company: "STMicroelectronics India",
    phone: "+91 9810236323",
    note: "Letter of Recommendation",
    recommendationLink: "https://drive.google.com/file/d/10oe1yW2T1WWpAxjc78JmjULWEfZyKvKj/view"
  },
  {
    name: "Mr. Atul Kumar Rawat",
    position: "Chairman",
    company: "Lucknow Chapter of ICSI",
    phone: "+91 9839444523",
    note: "Letter of Recommendation",
    recommendationLink: "https://drive.google.com/file/d/1AmnvtsgbeiamT-vTpm5btvCpIDcqxpql/view"
  }
];

