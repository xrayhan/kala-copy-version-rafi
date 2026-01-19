
import { Conversation, UserProfile } from './types';

export const CURRENT_USER: UserProfile = {
  id: 'user_1',
  name: 'Me',
  avatar: 'https://picsum.photos/seed/me/100/100',
};

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'kala_kopi_ai',
    name: 'Kala Copy AI (18+)',
    avatar: 'https://images.unsplash.com/photo-1675557009875-436f5993936f?w=100&h=100&fit=crop',
    lastMessage: 'Welcome to the 18+ zone. How can I help you tonight?',
    lastTimestamp: Date.now(),
    isOnline: true,
  },
  {
    id: 'sarah_smith',
    name: 'Sarah Smith',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    lastMessage: 'Did you see the new update?',
    lastTimestamp: Date.now() - 3600000,
    isOnline: false,
  },
  {
    id: 'john_doe',
    name: 'John Doe',
    avatar: 'https://picsum.photos/seed/john/100/100',
    lastMessage: 'Patwary sir is the best dev.',
    lastTimestamp: Date.now() - 7200000,
    isOnline: true,
  }
];
