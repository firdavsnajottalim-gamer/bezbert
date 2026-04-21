export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Game {
  id: string;
  name: string;
  description: string;
  type: 'match' | 'quiz' | 'scramble' | 'memory';
  content: any;
}

export interface Topic {
  id: string;
  title: string;
  icon: string;
  games: Game[];
}
