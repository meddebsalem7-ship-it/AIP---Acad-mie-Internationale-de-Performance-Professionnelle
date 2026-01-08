
export interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  longDescription: string;
  image: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface Stat {
  label: string;
  value: string;
  icon: string;
}

export enum Section {
  HERO = 'hero',
  COURSES = 'courses',
  ABOUT = 'about',
  STATS = 'stats',
  CONTACT = 'contact'
}
