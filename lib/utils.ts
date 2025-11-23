import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Calculate XP required for a level
export function getXpForLevel(level: number): number {
  // Exponential formula: XP = 100 * level^1.5
  return Math.floor(100 * Math.pow(level, 1.5));
}

// Calculate total XP needed to reach a level
export function getTotalXpForLevel(level: number): number {
  let totalXP = 0;
  for (let i = 1; i <= level; i++) {
    totalXP += getXpForLevel(i);
  }
  return totalXP;
}

// Calculate level from total XP
export function getLevelFromXp(totalXP: number): number {
  let level = 1;
  let xpNeeded = 0;
  
  while (xpNeeded <= totalXP) {
    xpNeeded += getXpForLevel(level);
    if (xpNeeded > totalXP) {
      return level;
    }
    level++;
  }
  
  return Math.max(1, level - 1);
}

// Calculate XP progress to next level
export function getXpProgress(currentXP: number, currentLevel: number): {
  current: number;
  required: number;
  percentage: number;
} {
  const xpForCurrentLevel = getTotalXpForLevel(currentLevel - 1);
  const xpForNextLevel = getTotalXpForLevel(currentLevel);
  const xpInCurrentLevel = currentXP - xpForCurrentLevel;
  const xpNeededForNext = xpForNextLevel - currentXP;
  const xpRequiredForLevel = xpForNextLevel - xpForCurrentLevel;
  
  return {
    current: xpInCurrentLevel,
    required: xpRequiredForLevel,
    percentage: Math.min(100, (xpInCurrentLevel / xpRequiredForLevel) * 100),
  };
}

// Calculate quiz XP based on performance
export function calculateQuizXp(
  correctAnswers: number,
  totalQuestions: number,
  timeSpent: number, // seconds
  fastAnswerCount: number,
  isPerfect: boolean
): number {
  let xp = 0;
  
  // Base XP for correct answers
  xp += correctAnswers * 10;
  
  // Quiz completion bonus
  xp += 50;
  
  // Perfect quiz bonus
  if (isPerfect) {
    xp += 100;
  }
  
  // Fast answer bonuses (already calculated per question)
  // This is handled separately in the quiz component
  
  return xp;
}

// Calculate fast answer bonus
export function getFastAnswerBonus(timeSpent: number): {
  xpBonus: number;
  badgeName?: string;
} {
  if (timeSpent <= 5) {
    return { xpBonus: 10, badgeName: "Lightning Fast ⚡" };
  } else if (timeSpent <= 10) {
    return { xpBonus: 5, badgeName: "Quick Thinker 🚀" };
  } else if (timeSpent <= 20) {
    return { xpBonus: 2, badgeName: "Steady Solver ✓" };
  }
  return { xpBonus: 0 };
}

// Format time in seconds to MM:SS
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

// Format date
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}

// Calculate accuracy percentage
export function calculateAccuracy(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((correct / total) * 100);
}

// Check if date is today
export function isToday(date: Date): boolean {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

// Check if date is yesterday
export function isYesterday(date: Date): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return (
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear()
  );
}

// Get streak status
export function getStreakStatus(lastActivityDate?: Date): {
  canContinue: boolean;
  isBroken: boolean;
} {
  if (!lastActivityDate) {
    return { canContinue: true, isBroken: false };
  }
  
  const today = new Date();
  const lastActivity = new Date(lastActivityDate);
  
  if (isToday(lastActivity)) {
    return { canContinue: false, isBroken: false };
  }
  
  if (isYesterday(lastActivity)) {
    return { canContinue: true, isBroken: false };
  }
  
  return { canContinue: false, isBroken: true };
}

// Generate unique ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Get badge rarity color
export function getBadgeRarityColor(rarity: "common" | "rare" | "epic" | "legendary"): string {
  switch (rarity) {
    case "common":
      return "bg-gray-500";
    case "rare":
      return "bg-blue-500";
    case "epic":
      return "bg-purple-500";
    case "legendary":
      return "bg-yellow-500";
    default:
      return "bg-gray-500";
  }
}

// Get subject color
export function getSubjectColor(subject: string): string {
  const subjectData = {
    "General Awareness": "bg-indigo-500",
    "Quantitative Aptitude": "bg-orange-500",
    "English Language": "bg-pink-500",
    "Reasoning Ability": "bg-teal-500",
  };
  return subjectData[subject as keyof typeof subjectData] || "bg-gray-500";
}

