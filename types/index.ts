// Exam Types
export type ExamType = "SSC CGL" | "SSC CHSL" | "SSC MTS" | "SSC CPO" | "Other";

export type Subject = 
  | "General Awareness" 
  | "Quantitative Aptitude" 
  | "English Language" 
  | "Reasoning Ability";

export type QuizMode = "practice" | "test" | "speed" | "daily";

export type BadgeRarity = "common" | "rare" | "epic" | "legendary";

export type BadgeCategory = "streak" | "performance" | "volume" | "mastery";

// Question Types
export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option (0-3)
  explanation: string;
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  timeLimit?: number; // Seconds
}

export interface Topic {
  id: string;
  name: string;
  description: string;
  questionCount: number;
  icon?: string;
}

export interface SubjectData {
  id: string;
  name: Subject;
  description: string;
  icon: string;
  color: string;
  topics: Topic[];
}

export interface ExamCategory {
  id: string;
  name: ExamType;
  description: string;
  icon: string;
  color: string;
  subjects: Subject[];
}

// Quiz/Exam Types
export interface QuizSession {
  id: string;
  examType: ExamType;
  subject: Subject;
  topic: string;
  mode: QuizMode;
  questions: Question[];
  answers: Map<string, number>; // questionId -> selectedOptionIndex
  startTime: Date;
  endTime?: Date;
  timeSpent: number; // seconds
  questionTimes: Map<string, number>; // questionId -> timeSpent in seconds
}

export interface QuizResult {
  sessionId: string;
  examType: ExamType;
  subject: Subject;
  topic: string;
  mode: QuizMode;
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  accuracy: number; // percentage
  timeSpent: number; // seconds
  xpEarned: number;
  badgesEarned: string[];
  completedAt: Date;
  fastAnswerCount: number;
  averageTimePerQuestion: number;
}

// User Types
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  level: number;
  xp: number;
  totalXP: number;
  badges: Badge[];
  bookmarks: string[]; // question IDs
  currentStreak: number;
  longestStreak: number;
  lastActivityDate?: Date;
  createdAt: Date;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: BadgeRarity;
  category: BadgeCategory;
  unlockedAt: Date;
}

// Progress Types
export interface SubjectProgress {
  subject: Subject;
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number;
  topicsCompleted: number;
  totalTopics: number;
  lastPracticed?: Date;
}

export interface TopicProgress {
  topicId: string;
  topicName: string;
  subject: Subject;
  totalQuestions: number;
  correctAnswers: number;
  accuracy: number;
  timesPracticed: number;
  lastPracticed?: Date;
  isWeakArea: boolean; // accuracy < 70%
}

export interface UserProgress {
  overallAccuracy: number;
  totalQuestionsAnswered: number;
  totalQuizzesCompleted: number;
  subjectProgress: Map<Subject, SubjectProgress>;
  topicProgress: Map<string, TopicProgress>;
  weakAreas: TopicProgress[];
}

// Leaderboard Types
export interface LeaderboardEntry {
  userId: string;
  username: string;
  avatar?: string;
  level: number;
  totalXP: number;
  overallAccuracy: number;
  questionsCompleted: number;
  rank: number;
}

// Fast Answer Bonus Types
export interface FastAnswerBonus {
  timeRange: string; // "0-5s", "5-10s", "10-20s"
  xpBonus: number;
  badgeName?: string;
}

