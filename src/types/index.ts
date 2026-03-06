// src/types/index.ts — all shared interfaces live here
export interface Personal {
  name: string
  nickname: string
  school: string
  major: string
  year: string
  role: string
  status: string
  gpa: string
  location: string
  email: string
  github: string
  linkedin: string
  bio: string[]
}

export interface SkillGroup {
  category: string
  tags: string[]
  primary: string[]
}

export interface Project {
  id: number;
  num: string;
  featured: boolean;
  title: string;
  description: string;
  stack: string[];
  emoji: string;
  github: string;
  live: string;
  images?: string[];
}

export interface Achievement {
  id: number
  icon: string
  date: string
  badge: string
  title: string
  description: string
}

export interface Certification {
  id: number
  icon: string
  date: string
  title: string
  score: number
  scoreMax: number
  issuer: string
  level: string
  badge: string
}
