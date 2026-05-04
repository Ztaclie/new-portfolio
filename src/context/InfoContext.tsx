import { createContext, useContext, useState, ReactNode } from "react";

interface PersonalInfo {
  name: string;
  role?: string;
  location?: string;
  skills?: string[];
  projects?: Array<{
    name: string;
    description: string;
    tech: string[];
  }>;
  social: {
    github: string;
    linkedin: string;
    instagram: string;
    twitter?: string;
  };
  email?: string;
  currentlyViewing?: string;
  description?: string;
}

interface InfoContextType {
  info: PersonalInfo;
  updateInfo: (newInfo: Partial<PersonalInfo>) => void;
  setCurrentlyViewing: (section: string) => void;
}

const InfoContext = createContext<InfoContextType | undefined>(undefined);

export const BASIC_INFO: PersonalInfo = {
  name: "Emin Demirci",
  role: "Full Stack Developer & Creative Technologist",
  location: "Konya, Türkiye",
  email: "contact@ztac.dev",

  currentlyViewing:
    "Building modern web applications, self-hosted systems, and immersive fantasy-inspired digital experiences.",

  description:
    "Passionate full stack developer focused on creating scalable web applications, self-hosted infrastructures, developer tools, and immersive UI/UX experiences. I enjoy combining engineering with creativity — from finance apps and automation systems to fantasy worldbuilding concepts and experimental interfaces.",

  social: {
    github: "https://github.com/Ztaclie",
    linkedin: "https://www.linkedin.com/in/mehmet-emin-demirci-ztac/",
    instagram: "https://instagram.com/cyber_ztac",
    twitter: "https://twitter.com/ztacdev",
  },

  projects: [
    {
      name: "FinanceZtac",
      description:
        "Personal finance management platform focused on expense tracking, analytics, and budgeting tools with modern dashboard experiences.",
      tech: ["JavaScript", "Node.js", "Chart.js", "SQLite", "Tailwind CSS"],
    },

    {
      name: "Clomosy Development",
      description:
        "Cross-platform desktop and mobile application development using Delphi FMX with focus on business applications and productivity tools.",
      tech: [
        "Delphi FMX",
        "Object Pascal",
        "Mobile Development",
        "Desktop Development",
        "Web Development",
      ],
    },

    {
      name: "Self-Hosted Infrastructure",
      description:
        "Personal server ecosystem for hosting applications, automation tools, databases, and private cloud services using Linux and Docker.",
      tech: ["Linux", "Docker", "NGINX", "PostgreSQL", "Firefly III", "DevOps"],
    },
  ],

  skills: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "Python",
    "C#",
    "Delphi FMX",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Framer Motion",
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "SQLite",
    "Microsoft SQL Server",
    "Firebase",
    "Prisma",
    "Docker",
    "Linux",
    "Git",
    "REST API",
    "Chart.js",
    "Figma",
    "Canva",
    "UI/UX Design",
    "System Architecture",
    "Self-Hosting",
  ],
};

export const InfoProvider = ({ children }: { children: ReactNode }) => {
  const [info, setInfo] = useState<PersonalInfo>({
    ...BASIC_INFO,
    currentlyViewing: "intro",
  });

  const updateInfo = (newInfo: Partial<PersonalInfo>) => {
    setInfo((prev) => {
      // Start with basic info
      const updatedInfo = { ...BASIC_INFO };

      // Keep social info if viewing contact section
      if (
        prev.currentlyViewing === "contact" ||
        newInfo.currentlyViewing === "contact"
      ) {
        if (prev.social) updatedInfo.social = prev.social;
        if (prev.email) updatedInfo.email = prev.email;
      }

      // Add new section data
      return {
        ...updatedInfo,
        ...newInfo,
        currentlyViewing: newInfo.currentlyViewing || prev.currentlyViewing,
      };
    });
  };

  const setCurrentlyViewing = (section: string) => {
    setInfo((prev) => {
      const updatedInfo = { ...BASIC_INFO };

      // Keep social info if viewing contact section
      if (section === "contact" || prev.currentlyViewing === "contact") {
        if (prev.social) updatedInfo.social = prev.social;
        if (prev.email) updatedInfo.email = prev.email;
      }

      // Add section specific data
      switch (section) {
        case "skills":
          if (prev.skills) updatedInfo.skills = prev.skills;
          break;
        case "projects":
          if (prev.projects) updatedInfo.projects = prev.projects;
          break;
        case "contact":
          if (prev.social) updatedInfo.social = prev.social;
          if (prev.email) updatedInfo.email = prev.email;
          break;
      }

      return { ...updatedInfo, currentlyViewing: section };
    });
  };

  return (
    <InfoContext.Provider value={{ info, updateInfo, setCurrentlyViewing }}>
      {children}
    </InfoContext.Provider>
  );
};

export const useInfo = () => {
  const context = useContext(InfoContext);
  if (!context) throw new Error("useInfo must be used within InfoProvider");
  return context;
};
