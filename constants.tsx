
import React from 'react';
import { 
  Code2, 
  Database, 
  Terminal, 
  Layers, 
  FileCode, 
  Cpu, 
  MessageSquare, 
  Lightbulb,
  Github
} from 'lucide-react';

export const PERSONAL_DATA = {
  name: "Majibul Rahman",
  email: "majibulrahman200@gmail.com",
  github: "https://github.com/Rahman200-r",
  shortIntro: "Diploma in Computer Science and Engineering (2026) | Aspiring web developer interested in building responsive and useful web applications."
};

export const HARD_SKILLS = [
  { name: "HTML", icon: <Layers className="w-6 h-6" /> },
  { name: "CSS", icon: <FileCode className="w-6 h-6" /> },
  { name: "Java", icon: <Cpu className="w-6 h-6" /> },
  { name: "Python", icon: <Terminal className="w-6 h-6" /> },
  { name: "JavaScript", icon: <Code2 className="w-6 h-6" /> },
  { name: "React", icon: <Code2 className="w-6 h-6" /> },
  { name: "TypeScript", icon: <FileCode className="w-6 h-6" /> },
  { name: "VS Code", icon: <Terminal className="w-6 h-6" /> },
  { name: "GitHub", icon: <Github className="w-6 h-6" /> },
  { name: "DBMS", icon: <Database className="w-6 h-6" /> },
];

export const SOFT_SKILLS = [
  {
    name: "Communication Skills",
    icon: <MessageSquare className="w-6 h-6" />,
    details: ["English communication", "Clear and concise written communication"]
  },
  {
    name: "Problem Solving",
    icon: <Lightbulb className="w-6 h-6" />,
    details: ["Analytical thinking", "Quick decision making"]
  }
];

export const PROJECTS = [
  { name: "Portfolio-X", description: "Responsive personal portfolio with React components and animations.", stack: ["React", "TypeScript", "Vite"], url: "https://github.com/Rahman200-r/majibul-rahman-portfolio--X" },
  { name: "HTML/CSS Portfolio", description: "A personal portfolio showcasing education and skills.", stack: ["HTML", "CSS"], url: "https://github.com/Rahman200-r/portfolio" },
  { name: "JavaScript Practice", description: "Practice programs covering loops, conditions and JavaScript fundamentals.", stack: ["JavaScript"], url: "https://github.com/Rahman200-r/javascript" },
];
