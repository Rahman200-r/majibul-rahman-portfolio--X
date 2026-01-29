
export interface Skill {
  name: string;
  level?: number;
  details?: string[];
}

export interface EducationGrade {
  subject: string;
  score: number | string;
}

export interface SemesterGrade {
  semester: string;
  cgpa: string | number;
}
