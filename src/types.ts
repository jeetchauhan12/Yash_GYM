export interface Program {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
  duration: string;
  vibe: string;
}

export interface ChoiceCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  stat?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  content: string;
  image: string;
  achievement: string;
}

export interface TransformationItem {
  id: string;
  title: string;
  beforeImg: string;
  afterImg: string;
  beforeStats: string;
  afterStats: string;
  duration: string;
  category: string;
}
