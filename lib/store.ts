import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Post } from '../types';

interface ObjectMap<T> {
  [key: number]: T[];
}

interface AppState {
  users: User[];
  setUsers: (users: User[]) => void;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  fetchedPosts: ObjectMap<Post>;
  setFetchedPosts: (userId: number, posts: Post[]) => void;
  
  localPosts: ObjectMap<Post>;
  addLocalPost: (userId: number, post: Post) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      users: [],
      setUsers: (users) => set({ users }),
      
      searchQuery: '',
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      
      fetchedPosts: {},
      setFetchedPosts: (userId, posts) => set((state) => ({
        fetchedPosts: {
          ...state.fetchedPosts,
          [userId]: posts,
        },
      })),
      
      localPosts: {},
      addLocalPost: (userId, post) => set((state) => {
        const userLocals = state.localPosts[userId] || [];
        return {
          localPosts: {
            ...state.localPosts,
            [userId]: [post, ...userLocals],
          },
        };
      }),
    }),
    {
      name: 'user-post-storage',
      partialize: (state) => ({ localPosts: state.localPosts }), 
    }
  )
);
