import { Match, Conversation, Message } from '../types';
import { dummyUsers } from './dummyUsers';

export const dummyMatches: Match[] = [
  {
    id: 'm1',
    user: dummyUsers[0],
    matchedAt: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 22), // 22 hours left
    hasMessaged: false,
    isNew: true,
  },
  {
    id: 'm2',
    user: dummyUsers[1],
    matchedAt: new Date(Date.now() - 1000 * 60 * 60 * 12), // 12 hours ago
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 12), // 12 hours left
    hasMessaged: true,
    isNew: false,
  },
  {
    id: 'm3',
    user: dummyUsers[2],
    matchedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
    hasMessaged: true,
    isNew: false,
  },
  {
    id: 'm4',
    user: dummyUsers[4],
    matchedAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 23.5), // 23.5 hours left
    hasMessaged: false,
    isNew: true,
  },
];

const generateMessages = (matchId: string, userId: string): Message[] => {
  const messageTemplates: Record<string, Message[]> = {
    m2: [
      {
        id: 'msg1',
        senderId: dummyUsers[1].id,
        receiverId: 'current',
        content: 'Hey! I noticed you like travel too. What was your favorite trip? 🌍',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 10),
        read: true,
        type: 'text',
      },
      {
        id: 'msg2',
        senderId: 'current',
        receiverId: dummyUsers[1].id,
        content: 'Hi Sophia! Japan was incredible - the food, the culture, everything! How about you?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 9),
        read: true,
        type: 'text',
      },
      {
        id: 'msg3',
        senderId: dummyUsers[1].id,
        receiverId: 'current',
        content: 'Omg yes! Japan is on my bucket list. I loved Bali - the yoga retreats there are amazing 🧘‍♀️',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8),
        read: true,
        type: 'text',
      },
      {
        id: 'msg4',
        senderId: 'current',
        receiverId: dummyUsers[1].id,
        content: 'That sounds perfect for you! Would love to hear more about it over coffee sometime ☕',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 7),
        read: true,
        type: 'text',
      },
      {
        id: 'msg5',
        senderId: dummyUsers[1].id,
        receiverId: 'current',
        content: "I'd love that! Are you free this weekend?",
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        read: false,
        type: 'text',
      },
    ],
    m3: [
      {
        id: 'msg6',
        senderId: dummyUsers[2].id,
        receiverId: 'current',
        content: 'Hi! Fellow coffee addict here ☕ What\'s your go-to order?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
        read: true,
        type: 'text',
      },
      {
        id: 'msg7',
        senderId: 'current',
        receiverId: dummyUsers[2].id,
        content: 'Oat milk latte, always! You?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1.9),
        read: true,
        type: 'text',
      },
      {
        id: 'msg8',
        senderId: dummyUsers[2].id,
        receiverId: 'current',
        content: 'Classic americano for me - med school requires serious caffeine 😅',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1.8),
        read: true,
        type: 'text',
      },
    ],
  };

  return messageTemplates[matchId] || [];
};

export const dummyConversations: Conversation[] = dummyMatches
  .filter((match) => match.hasMessaged)
  .map((match) => {
    const messages = generateMessages(match.id, match.user.id);
    return {
      id: `conv_${match.id}`,
      match,
      messages,
      lastMessage: messages[messages.length - 1],
      unreadCount: messages.filter((m) => !m.read && m.senderId !== 'current').length,
    };
  });

