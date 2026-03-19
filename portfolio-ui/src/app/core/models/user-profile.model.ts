export interface Skill {
  id: string;
  name: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  description: string;
  startDate: string;
  endDate?: string;
  skills: Skill[];
}

export interface UserProfile {
  id: string;
  fullName: string;
  about: string;
  headline: string;
  photoUrl: string;
  experiences: Experience[];
}
