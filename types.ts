
export interface User {
  id: string;
  name: string;
  email: string;
  picture: string;
  isAdmin: boolean;
  hasVoted: boolean;
  votedFor?: string;
  hasRated: boolean;
}

export interface Editor {
  id: string;
  name: string;
  videoUrl: string;
  thumbnailUrl: string;
  votes: number;
}

export interface Rating {
  userId: string;
  userName: string;
  score: number;
  timestamp: number;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  package: string;
  status: 'pending' | 'confirmed';
  timestamp: number;
}
