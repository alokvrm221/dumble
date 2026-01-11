import { create } from 'zustand';
import { Match, Conversation, Message } from '../types';
import { dummyMatches, dummyConversations } from '../data';

interface MatchState {
  matches: Match[];
  conversations: Conversation[];
  activeConversation: Conversation | null;
  
  // Actions
  addMatch: (match: Match) => void;
  removeMatch: (matchId: string) => void;
  setActiveConversation: (conversationId: string | null) => void;
  sendMessage: (conversationId: string, content: string) => void;
  markAsRead: (conversationId: string) => void;
  startConversation: (matchId: string) => void;
}

export const useMatchStore = create<MatchState>((set, get) => ({
  matches: dummyMatches,
  conversations: dummyConversations,
  activeConversation: null,

  addMatch: (match) =>
    set((state) => ({
      matches: [match, ...state.matches],
    })),

  removeMatch: (matchId) =>
    set((state) => ({
      matches: state.matches.filter((m) => m.id !== matchId),
      conversations: state.conversations.filter((c) => c.match.id !== matchId),
    })),

  setActiveConversation: (conversationId) => {
    const { conversations } = get();
    const conversation = conversationId 
      ? conversations.find((c) => c.id === conversationId) || null 
      : null;
    set({ activeConversation: conversation });
  },

  sendMessage: (conversationId, content) => {
    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      senderId: 'current',
      receiverId: '', // Will be set based on conversation
      content,
      timestamp: new Date(),
      read: true,
      type: 'text',
    };

    set((state) => ({
      conversations: state.conversations.map((conv) => {
        if (conv.id === conversationId) {
          const updatedMessages = [...conv.messages, newMessage];
          return {
            ...conv,
            messages: updatedMessages,
            lastMessage: newMessage,
          };
        }
        return conv;
      }),
      activeConversation: state.activeConversation?.id === conversationId
        ? {
            ...state.activeConversation,
            messages: [...state.activeConversation.messages, newMessage],
            lastMessage: newMessage,
          }
        : state.activeConversation,
    }));
  },

  markAsRead: (conversationId) =>
    set((state) => ({
      conversations: state.conversations.map((conv) => {
        if (conv.id === conversationId) {
          return {
            ...conv,
            messages: conv.messages.map((msg) => ({ ...msg, read: true })),
            unreadCount: 0,
          };
        }
        return conv;
      }),
    })),

  startConversation: (matchId) => {
    const { matches, conversations } = get();
    const match = matches.find((m) => m.id === matchId);
    
    if (!match) return;
    
    // Check if conversation already exists
    const existingConv = conversations.find((c) => c.match.id === matchId);
    if (existingConv) return;
    
    const newConversation: Conversation = {
      id: `conv_${matchId}`,
      match: { ...match, hasMessaged: true },
      messages: [],
      unreadCount: 0,
    };

    set((state) => ({
      matches: state.matches.map((m) => 
        m.id === matchId ? { ...m, hasMessaged: true } : m
      ),
      conversations: [newConversation, ...state.conversations],
    }));
  },
}));

