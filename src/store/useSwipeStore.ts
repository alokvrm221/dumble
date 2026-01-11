import { create } from 'zustand';
import { UserProfile, SwipeAction, SwipeDirection } from '../types';
import { dummyUsers } from '../data';

interface SwipeState {
  profiles: UserProfile[];
  currentIndex: number;
  swipeHistory: SwipeAction[];
  likedProfiles: UserProfile[];
  passedProfiles: UserProfile[];
  superLikedProfiles: UserProfile[];
  
  // Actions
  swipe: (direction: SwipeDirection) => void;
  undoSwipe: () => void;
  resetProfiles: () => void;
  loadMoreProfiles: () => void;
}

export const useSwipeStore = create<SwipeState>((set, get) => ({
  profiles: [...dummyUsers],
  currentIndex: 0,
  swipeHistory: [],
  likedProfiles: [],
  passedProfiles: [],
  superLikedProfiles: [],

  swipe: (direction) => {
    const { profiles, currentIndex, swipeHistory, likedProfiles, passedProfiles, superLikedProfiles } = get();
    
    if (currentIndex >= profiles.length) return;
    
    const currentProfile = profiles[currentIndex];
    const action: SwipeAction = {
      userId: currentProfile.id,
      direction,
      timestamp: new Date(),
    };

    set({
      currentIndex: currentIndex + 1,
      swipeHistory: [...swipeHistory, action],
      likedProfiles: direction === 'right' ? [...likedProfiles, currentProfile] : likedProfiles,
      passedProfiles: direction === 'left' ? [...passedProfiles, currentProfile] : passedProfiles,
      superLikedProfiles: direction === 'up' ? [...superLikedProfiles, currentProfile] : superLikedProfiles,
    });
  },

  undoSwipe: () => {
    const { currentIndex, swipeHistory, likedProfiles, passedProfiles, superLikedProfiles, profiles } = get();
    
    if (swipeHistory.length === 0 || currentIndex === 0) return;
    
    const lastAction = swipeHistory[swipeHistory.length - 1];
    const previousProfile = profiles[currentIndex - 1];
    
    set({
      currentIndex: currentIndex - 1,
      swipeHistory: swipeHistory.slice(0, -1),
      likedProfiles: lastAction.direction === 'right' 
        ? likedProfiles.filter((p) => p.id !== previousProfile.id) 
        : likedProfiles,
      passedProfiles: lastAction.direction === 'left' 
        ? passedProfiles.filter((p) => p.id !== previousProfile.id) 
        : passedProfiles,
      superLikedProfiles: lastAction.direction === 'up' 
        ? superLikedProfiles.filter((p) => p.id !== previousProfile.id) 
        : superLikedProfiles,
    });
  },

  resetProfiles: () => {
    set({
      profiles: [...dummyUsers],
      currentIndex: 0,
      swipeHistory: [],
      likedProfiles: [],
      passedProfiles: [],
      superLikedProfiles: [],
    });
  },

  loadMoreProfiles: () => {
    // In a real app, this would fetch more profiles from API
    const { profiles } = get();
    const shuffled = [...dummyUsers].sort(() => Math.random() - 0.5);
    set({ profiles: [...profiles, ...shuffled] });
  },
}));

