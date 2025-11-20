export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
}

export interface TechStack {
  name: string;
  icon: string;
  category: string;
  color: string;
  url: string;
}

export interface LearningMaterial {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  pdfUrl: string;
  category: string;
  ageGroup: string;
  difficulty: string;
}

export interface KidsCenter {
  id: string;
  name: string;
  type: 'Kumon' | 'Kidzoona' | 'Other';
  address: string;
  lat: number;
  lng: number;
  phone: string;
  hours: string;
}

export interface ScheduleSlot {
  id: string;
  centerName: string;
  date: string;
  time: string;
  duration: string;
  instructor: string;
  available: boolean;
}
