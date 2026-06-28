export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location?: string;
  period: string;
  grade: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Internship {
  id: string;
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
}

export interface Project {
  id: string;
  title: string;
  technologies: string[];
  description: string;
  githubUrl: string;
  liveUrl: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  score?: string;
}

export const portfolioData = {
  personalInfo: {
    name: "Gunde Bhargavi",
    title: "Gunde Bhargavi",
    roles: ["Data Analyst", "Data Scientist", "AI/ML Enthusiast"],
    summary: [
      "Computer Science Graduate with Honours in Artificial Intelligence and Machine Learning and hands-on experience in Data Analysis, Data Visualization, Machine Learning, and Business Intelligence through internships and projects.",
      "Skilled in Python, SQL (MySQL), Microsoft Excel, Power BI, Tableau, DAX, Power Query, Pandas, NumPy, ETL, Dashboard Development, and Machine Learning.",
      "Passionate about applying data-driven techniques to solve business problems and generate actionable insights."
    ],
    about: [
      "Computer Science Graduate with Honours in Artificial Intelligence and Machine Learning with practical experience in Data Analytics, Business Intelligence, Dashboard Development, Data Visualization, and Machine Learning through internships and academic projects.",
      "Interested in Data Analytics, Business Intelligence, Artificial Intelligence, and Data Science."
    ],
    contact: {
      phone: "+91 8825590076",
      email: "gundebhargavi107@gmail.com",
      linkedin: "https://linkedin.com/in/gunde-bhargavi-7a9b81273",
      linkedinUsername: "linkedin.com/in/gunde-bhargavi-7a9b81273",
      github: "https://github.com/Bhargavi651",
      githubUsername: "github.com/Bhargavi651",
    }
  },
  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Engineering",
      field: "Computer Science Engineering (Honours in AI/ML)",
      institution: "KCG College of Technology",
      location: "Chennai",
      period: "2022 – 2026",
      grade: "CGPA: 8.23"
    },
    {
      id: "edu-2",
      degree: "Higher Secondary",
      field: "HSC Schooling",
      institution: "Sacred Heart Matriculation Higher Secondary School",
      period: "2022",
      grade: "68.8%"
    },
    {
      id: "edu-3",
      degree: "Secondary School",
      field: "SSLC Schooling",
      institution: "Sacred Heart Matriculation Higher Secondary School",
      period: "2020",
      grade: "82.8%"
    }
  ] as Education[],
  skills: [
    {
      category: "Programming & Querying",
      skills: ["Python", "SQL (MySQL)"]
    },
    {
      category: "Data Analysis & BI Tools",
      skills: ["Microsoft Excel", "Power BI", "Tableau", "DAX", "Power Query", "KPI"]
    },
    {
      category: "Libraries & Concepts",
      skills: [
        "Pandas",
        "NumPy",
        "Data Cleaning",
        "Exploratory Data Analysis (EDA)",
        "Dashboard Development",
        "Data Visualization",
        "ETL"
      ]
    },
    {
      category: "Machine Learning",
      skills: ["Basic Machine Learning", "Clustering", "PCA", "Predictive Modeling"]
    },
    {
      category: "Soft Skills",
      skills: ["Analytical Thinking", "Problem Solving", "Communication", "Team Collaboration"]
    }
  ] as SkillCategory[],
  internships: [
    {
      id: "intern-1",
      company: "MITBOTS",
      role: "AI/ML Engineer Intern",
      period: "August 2025 – November 2025",
      responsibilities: [
        "Built an OCR-based handwritten text recognition model.",
        "Performed data preprocessing, model training, and evaluation.",
        "Collaborated with the development team to integrate the model into the project workflow."
      ]
    },
    {
      id: "intern-2",
      company: "CyberBind",
      role: "Data Science Intern",
      period: "January 2024 – March 2024",
      responsibilities: [
        "Worked on real-world datasets performing data preprocessing and exploratory data analysis.",
        "Implemented basic machine learning models for prediction tasks.",
        "Utilized Pandas and NumPy for data manipulation and analysis."
      ]
    }
  ] as Internship[],
  projects: [
    {
      id: "proj-1",
      title: "Customer Segmentation for E-Commerce",
      technologies: ["Python", "SQL", "Machine Learning"],
      description: "Applied K-Means clustering and PCA to segment customers into distinct groups, enabling targeted marketing and data-driven business decisions.",
      githubUrl: "https://github.com/Bhargavi651",
      liveUrl: "#"
    },
    {
      id: "proj-2",
      title: "UK Road Accident Analysis",
      technologies: ["Python", "SQL", "Power BI"],
      description: "Analyzed UK road accident records and built interactive dashboards to analyze accident hotspots, severity trends, and the impact of weather and time.",
      githubUrl: "https://github.com/Bhargavi651",
      liveUrl: "#"
    },
    {
      id: "proj-3",
      title: "Subscription Revenue Analysis",
      technologies: ["Power BI", "Microsoft Excel"],
      description: "Developed a Power BI dashboard to analyze subscription revenue, customer distribution, and country-wise performance using a dataset containing over 10,000 records.",
      githubUrl: "https://github.com/Bhargavi651",
      liveUrl: "#"
    },
    {
      id: "proj-4",
      title: "Superstore Sales Analysis",
      technologies: ["Power BI", "Microsoft Excel"],
      description: "Performed data cleaning and exploratory analysis before creating dashboards to visualize sales performance by region, category, and monthly trends.",
      githubUrl: "https://github.com/Bhargavi651",
      liveUrl: "#"
    },
    {
      id: "proj-5",
      title: "PetSense – AI-Powered Smart Pet Care App",
      technologies: ["Python", "Flask", "React.js", "Tailwind CSS"],
      description: "Developed an AI-powered web application for dog emotion detection using machine learning and achieved 84% model accuracy with smart care recommendations.",
      githubUrl: "https://github.com/Bhargavi651",
      liveUrl: "#"
    }
  ] as Project[],
  certifications: [
    {
      id: "cert-1",
      title: "Deloitte Data Analytics Job Simulation",
      issuer: "Forage",
      date: "June 2026"
    },
    {
      id: "cert-2",
      title: "NPTEL Python for Data Science",
      issuer: "Elite Certification",
      date: "January 2024",
      score: "Score: 64%"
    },
    {
      id: "cert-3",
      title: "Linguaskill Business",
      issuer: "Cambridge Assessment",
      date: "November 2022",
      score: "Score: 150+"
    },
    {
      id: "cert-4",
      title: "Model United Nations Conference",
      issuer: "Represented India at the United Nations Commission on the Status of Women (UNCSW), KCG College of Technology",
      date: "September 2024"
    }
  ] as Certification[]
};
