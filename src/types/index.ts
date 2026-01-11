// User Profile Types
export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  occupation: string;
  company?: string;
  education?: string;
  location: string;
  distance: number; // in km
  images: string[];
  interests: string[];
  verified: boolean;
  premium: boolean;
  lastActive: Date;
  prompts: ProfilePrompt[];
}

export interface ProfilePrompt {
  question: string;
  answer: string;
}

// Match Types
export interface Match {
  id: string;
  user: UserProfile;
  matchedAt: Date;
  expiresAt?: Date; // For Bumble's 24h timer
  hasMessaged: boolean;
  isNew: boolean;
}

// Message Types
export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  read: boolean;
  type: 'text' | 'image' | 'gif';
}

export interface Conversation {
  id: string;
  match: Match;
  messages: Message[];
  lastMessage?: Message;
  unreadCount: number;
}

// Swipe Actions
export type SwipeDirection = 'left' | 'right' | 'up';

export interface SwipeAction {
  userId: string;
  direction: SwipeDirection;
  timestamp: Date;
}

// Filter Types
export interface FilterSettings {
  ageRange: [number, number];
  distance: number;
  showVerifiedOnly: boolean;
  interests: string[];
}

// Navigation Types
export type RootStackParamList = {
  Main: undefined;
  Profile: { userId: string };
  Chat: { conversationId: string };
  Settings: undefined;
  EditProfile: undefined;
  Filters: undefined;
};

export type MainTabParamList = {
  Swipe: undefined;
  Matches: undefined;
  Messages: undefined;
  Profile: undefined;
};

