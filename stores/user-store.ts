import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { User, Badge, QuizResult } from "@/types";
import { getLevelFromXp, getXpProgress } from "@/lib/utils";
import { BADGE_DEFINITIONS } from "@/lib/constants";
import { generateId } from "@/lib/utils";
import { isToday, isYesterday } from "@/lib/utils";

interface UserState {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, email: string) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  addXP: (xp: number) => void;
  addBadge: (badgeId: string) => void;
  updateStreak: () => void;
  addBookmark: (questionId: string) => void;
  removeBookmark: (questionId: string) => void;
  checkBadgeUnlocks: (result: QuizResult) => void;
}

const getInitialUser = (): User => ({
  id: generateId(),
  username: "",
  email: "",
  level: 1,
  xp: 0,
  totalXP: 0,
  badges: [],
  bookmarks: [],
  currentStreak: 0,
  longestStreak: 0,
  createdAt: new Date(),
});

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      
      login: (username: string, email: string) => {
        const existingUser = get().user;
        const user: User = existingUser || {
          ...getInitialUser(),
          username,
          email,
        };
        
        set({
          user,
          isAuthenticated: true,
        });
      },
      
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
        });
      },
      
      updateUser: (updates: Partial<User>) => {
        const currentUser = get().user;
        if (!currentUser) return;
        
        set({
          user: { ...currentUser, ...updates },
        });
      },
      
      addXP: (xp: number) => {
        const currentUser = get().user;
        if (!currentUser) return;
        
        const newTotalXP = currentUser.totalXP + xp;
        const newLevel = getLevelFromXp(newTotalXP);
        const newXP = newTotalXP - (newLevel > currentUser.level ? getXpProgress(newTotalXP, newLevel).current : currentUser.xp);
        
        const updatedUser: User = {
          ...currentUser,
          totalXP: newTotalXP,
          xp: newXP,
          level: newLevel,
        };
        
        set({ user: updatedUser });
        
        // Check for level-based badges
        if (newLevel >= 10 && !updatedUser.badges.find((b) => b.id === "level_10")) {
          get().addBadge("level_10");
        }
        if (newLevel >= 25 && !updatedUser.badges.find((b) => b.id === "level_25")) {
          get().addBadge("level_25");
        }
        if (newLevel >= 50 && !updatedUser.badges.find((b) => b.id === "level_50")) {
          get().addBadge("level_50");
        }
      },
      
      addBadge: (badgeId: string) => {
        const currentUser = get().user;
        if (!currentUser) return;
        
        // Check if badge already exists
        if (currentUser.badges.find((b) => b.id === badgeId)) {
          return;
        }
        
        const badgeDef = BADGE_DEFINITIONS[badgeId as keyof typeof BADGE_DEFINITIONS];
        if (!badgeDef) return;
        
        const badge: Badge = {
          id: badgeId,
          name: badgeDef.name,
          description: badgeDef.description,
          icon: badgeDef.icon,
          rarity: badgeDef.rarity,
          category: badgeDef.category,
          unlockedAt: new Date(),
        };
        
        set({
          user: {
            ...currentUser,
            badges: [...currentUser.badges, badge],
          },
        });
      },
      
      updateStreak: () => {
        const currentUser = get().user;
        if (!currentUser) return;
        
        const lastActivity = currentUser.lastActivityDate;
        let newStreak = currentUser.currentStreak;
        let newLongestStreak = currentUser.longestStreak;
        
        if (!lastActivity) {
          newStreak = 1;
        } else {
          const lastDate = new Date(lastActivity);
          if (isToday(lastDate)) {
            // Already practiced today, no change
            return;
          } else if (isYesterday(lastDate)) {
            // Continue streak
            newStreak = currentUser.currentStreak + 1;
          } else {
            // Streak broken, start new
            newStreak = 1;
          }
        }
        
        if (newStreak > newLongestStreak) {
          newLongestStreak = newStreak;
        }
        
        // Check for streak badges
        if (newStreak >= 7 && !currentUser.badges.find((b) => b.id === "streak_7")) {
          get().addBadge("streak_7");
        }
        if (newStreak >= 30 && !currentUser.badges.find((b) => b.id === "streak_30")) {
          get().addBadge("streak_30");
        }
        if (newStreak >= 100 && !currentUser.badges.find((b) => b.id === "streak_100")) {
          get().addBadge("streak_100");
        }
        
        set({
          user: {
            ...currentUser,
            currentStreak: newStreak,
            longestStreak: newLongestStreak,
            lastActivityDate: new Date(),
          },
        });
      },
      
      addBookmark: (questionId: string) => {
        const currentUser = get().user;
        if (!currentUser) return;
        
        if (!currentUser.bookmarks.includes(questionId)) {
          set({
            user: {
              ...currentUser,
              bookmarks: [...currentUser.bookmarks, questionId],
            },
          });
        }
      },
      
      removeBookmark: (questionId: string) => {
        const currentUser = get().user;
        if (!currentUser) return;
        
        set({
          user: {
            ...currentUser,
            bookmarks: currentUser.bookmarks.filter((id) => id !== questionId),
          },
        });
      },
      
      checkBadgeUnlocks: (result: QuizResult) => {
        const currentUser = get().user;
        if (!currentUser) return;
        
        // Perfect score badge
        if (result.accuracy === 100 && !currentUser.badges.find((b) => b.id === "perfect_score")) {
          get().addBadge("perfect_score");
        }
        
        // Volume badges (check total questions answered)
        const totalQuestions = currentUser.totalXP / 10; // Rough estimate, should track separately
        if (totalQuestions >= 100 && !currentUser.badges.find((b) => b.id === "questions_100")) {
          get().addBadge("questions_100");
        }
        if (totalQuestions >= 1000 && !currentUser.badges.find((b) => b.id === "questions_1000")) {
          get().addBadge("questions_1000");
        }
        if (totalQuestions >= 10000 && !currentUser.badges.find((b) => b.id === "questions_10000")) {
          get().addBadge("questions_10000");
        }
        
        // Speed demon badge (if fast answers >= 10)
        if (result.fastAnswerCount >= 10 && !currentUser.badges.find((b) => b.id === "speed_demon")) {
          get().addBadge("speed_demon");
        }
      },
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated }),
    }
  )
);

