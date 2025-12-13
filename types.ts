export interface Novel {
  id: string;
  title: string;
  description: string;
  cover?: string; // Placeholder for image
  createdAt: number;
  updatedAt: number;
  genre: string;
}

export interface Chapter {
  id: string;
  novelId: string;
  title: string;
  content: string;
  order: number;
  summary?: string; // AI generated summary for memory
  updatedAt: number;
}

export interface Character {
  id: string;
  novelId: string;
  name: string;
  role: string;
  description: string;
  personality: string;
  appearance: string;
  avatar?: string; // Placeholder for anime generation
}

export interface WorldSetting {
  id: string;
  novelId: string;
  title: string;
  content: string;
  category: 'History' | 'MagicSystem' | 'Geography' | 'Factions' | 'Other';
}

// AI Context Interfaces
export interface AIRequestOptions {
  model: string;
  temperature?: number;
  systemInstruction?: string;
}

export type ViewState = 'dashboard' | 'editor' | 'settings' | 'characters' | 'world';
