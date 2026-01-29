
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
  Github,
  Mail,
  Phone,
  Calendar
} from 'lucide-react';

export const PERSONAL_DATA = {
  name: "Majibul Rahman",
  age: "17 years old",
  dob: "November 3, 2008",
  email: "majibulrahman200@gmail.com",
  mobile: "9980215407",
  shortIntro: "Aspiring developer passionate about building modern web applications and solving complex problems with code."
};

export const HARD_SKILLS = [
  { name: "HTML", icon: <Layers className="w-6 h-6" />, level: 90 },
  { name: "CSS", icon: <FileCode className="w-6 h-6" />, level: 85 },
  { name: "Java", icon: <Cpu className="w-6 h-6" />, level: 75 },
  { name: "Python", icon: <Terminal className="w-6 h-6" />, level: 80 },
  { name: "DBMS", icon: <Database className="w-6 h-6" />, level: 70 },
];

export const SOFT_SKILLS = [
  {
    name: "Communication Skills",
    icon: <MessageSquare className="w-6 h-6" />,
    details: ["Fluent in English", "Clear and concise written communication"]
  },
  {
    name: "Problem Solving",
    icon: <Lightbulb className="w-6 h-6" />,
    details: ["Analytical thinking", "Quick decision making"]
  }
];

export const TENTH_GRADES = [
  { subject: "Mathematics", score: 73 },
  { subject: "English", score: 86 },
  { subject: "Science", score: 95 },
  { subject: "Social Studies", score: 89 },
  { subject: "Hindi", score: 95 },
];

export const SEMESTER_GRADES = [
  { semester: "Semester 1", cgpa: "5.5" },
  { semester: "Semester 2", cgpa: "7.5" },
  { semester: "Semester 3", cgpa: "6.0" },
  { semester: "Semester 4", cgpa: "5.8" },
  { semester: "Semester 5", cgpa: "NA" },
];
