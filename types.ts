export interface User {
  id: string;
  name: string;
  email: string;
  board?: string;
  grade?: string;
}

export interface Board {
  id: string;
  name: string;
  province: string;
  logo: string;
}

export interface Subject {
  id: string;
  name: string;
  icon: any;
}

export interface VideoResource {
  id: string;
  title: string;
  channelName: string;
  thumbnailUrl: string;
  videoUrl: string; // Generic YouTube search link or specific ID
}

export interface PastPaper {
  id: string;
  year: number;
  subject: string;
  board: string;
  title: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
