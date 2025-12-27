
export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  text: string;
  authorRole?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  level: 'Basic' | 'Intermediate' | 'Advanced' | 'All Levels';
}

export interface ArtIdea {
  title: string;
  difficulty: string;
  materials: string[];
  steps: string[];
}
