import type { ExamType, Subject, Topic, SubjectData, ExamCategory, FastAnswerBonus } from "@/types";

// Exam Categories
export const EXAM_CATEGORIES: ExamCategory[] = [
  {
    id: "ssc-cgl",
    name: "SSC CGL",
    description: "Combined Graduate Level - For graduate-level positions",
    icon: "🎓",
    color: "bg-blue-500",
    subjects: ["General Awareness", "Quantitative Aptitude", "English Language", "Reasoning Ability"],
  },
  {
    id: "ssc-chsl",
    name: "SSC CHSL",
    description: "Combined Higher Secondary Level - For 10+2 level positions",
    icon: "📚",
    color: "bg-green-500",
    subjects: ["General Awareness", "Quantitative Aptitude", "English Language", "Reasoning Ability"],
  },
  {
    id: "ssc-mts",
    name: "SSC MTS",
    description: "Multi-Tasking Staff - For non-technical positions",
    icon: "💼",
    color: "bg-purple-500",
    subjects: ["General Awareness", "Quantitative Aptitude", "English Language", "Reasoning Ability"],
  },
  {
    id: "ssc-cpo",
    name: "SSC CPO",
    description: "Central Police Organization - For police constable positions",
    icon: "🛡️",
    color: "bg-red-500",
    subjects: ["General Awareness", "Quantitative Aptitude", "English Language", "Reasoning Ability"],
  },
];

// Subjects with Topics
export const SUBJECTS_DATA: SubjectData[] = [
  {
    id: "general-awareness",
    name: "General Awareness",
    description: "Current Affairs, History, Geography, Polity, Economy, Science & Tech",
    icon: "🌍",
    color: "bg-indigo-500",
    topics: [
      { id: "current-affairs", name: "Current Affairs", description: "Latest news and events", questionCount: 50 },
      { id: "history", name: "History", description: "Indian and World History", questionCount: 50 },
      { id: "geography", name: "Geography", description: "Physical and Political Geography", questionCount: 50 },
      { id: "polity", name: "Polity", description: "Indian Constitution and Governance", questionCount: 50 },
      { id: "economy", name: "Economy", description: "Indian Economy and Banking", questionCount: 50 },
      { id: "science-tech", name: "Science & Technology", description: "Scientific developments", questionCount: 50 },
    ],
  },
  {
    id: "quantitative-aptitude",
    name: "Quantitative Aptitude",
    description: "Number System, Algebra, Geometry, Data Interpretation, Arithmetic",
    icon: "🔢",
    color: "bg-orange-500",
    topics: [
      { id: "number-system", name: "Number System", description: "Basic number operations", questionCount: 50 },
      { id: "algebra", name: "Algebra", description: "Equations and expressions", questionCount: 50 },
      { id: "geometry", name: "Geometry", description: "Shapes and measurements", questionCount: 50 },
      { id: "data-interpretation", name: "Data Interpretation", description: "Charts and graphs", questionCount: 50 },
      { id: "arithmetic", name: "Arithmetic", description: "Percentages, ratios, averages", questionCount: 50 },
    ],
  },
  {
    id: "english-language",
    name: "English Language",
    description: "Grammar, Vocabulary, Comprehension, Sentence Correction, Synonyms & Antonyms",
    icon: "📖",
    color: "bg-pink-500",
    topics: [
      { id: "grammar", name: "Grammar", description: "English grammar rules", questionCount: 50 },
      { id: "vocabulary", name: "Vocabulary", description: "Word meanings and usage", questionCount: 50 },
      { id: "comprehension", name: "Comprehension", description: "Reading comprehension", questionCount: 50 },
      { id: "sentence-correction", name: "Sentence Correction", description: "Error spotting and correction", questionCount: 50 },
      { id: "synonyms-antonyms", name: "Synonyms & Antonyms", description: "Word relationships", questionCount: 50 },
    ],
  },
  {
    id: "reasoning-ability",
    name: "Reasoning Ability",
    description: "Logical, Analytical, Verbal, Non-Verbal, Coding-Decoding",
    icon: "🧩",
    color: "bg-teal-500",
    topics: [
      { id: "logical-reasoning", name: "Logical Reasoning", description: "Logical thinking and patterns", questionCount: 50 },
      { id: "analytical-reasoning", name: "Analytical Reasoning", description: "Problem-solving skills", questionCount: 50 },
      { id: "verbal-reasoning", name: "Verbal Reasoning", description: "Word-based reasoning", questionCount: 50 },
      { id: "non-verbal-reasoning", name: "Non-Verbal Reasoning", description: "Visual patterns", questionCount: 50 },
      { id: "coding-decoding", name: "Coding-Decoding", description: "Pattern recognition", questionCount: 50 },
    ],
  },
];

// Fast Answer Bonus Configuration
export const FAST_ANSWER_BONUSES: FastAnswerBonus[] = [
  { timeRange: "0-5s", xpBonus: 10, badgeName: "Lightning Fast ⚡" },
  { timeRange: "5-10s", xpBonus: 5, badgeName: "Quick Thinker 🚀" },
  { timeRange: "10-20s", xpBonus: 2, badgeName: "Steady Solver ✓" },
];

// XP Configuration
export const XP_CONFIG = {
  BASE_CORRECT_ANSWER: 10,
  QUIZ_COMPLETION: 50,
  PERFECT_QUIZ: 100,
  STREAK_BONUS: 25,
} as const;

// Level Configuration (20 levels from Beginner to Grand Master)
export const LEVEL_NAMES = [
  "Beginner",
  "Novice",
  "Apprentice",
  "Learner",
  "Student",
  "Scholar",
  "Expert",
  "Master",
  "Advanced Master",
  "Elite",
  "Elite Master",
  "Grand Master",
  "Grand Master II",
  "Grand Master III",
  "Grand Master IV",
  "Grand Master V",
  "Grand Master VI",
  "Grand Master VII",
  "Grand Master VIII",
  "Grand Master IX",
] as const;

// Badge Definitions
export const BADGE_DEFINITIONS = {
  // Streak Badges
  streak_7: {
    id: "streak_7",
    name: "Week Warrior",
    description: "Maintain a 7-day streak",
    icon: "🔥",
    rarity: "common" as const,
    category: "streak" as const,
    requirement: { type: "streak", value: 7 },
  },
  streak_30: {
    id: "streak_30",
    name: "Monthly Champion",
    description: "Maintain a 30-day streak",
    icon: "⭐",
    rarity: "rare" as const,
    category: "streak" as const,
    requirement: { type: "streak", value: 30 },
  },
  streak_100: {
    id: "streak_100",
    name: "Century Streak",
    description: "Maintain a 100-day streak",
    icon: "💯",
    rarity: "epic" as const,
    category: "streak" as const,
    requirement: { type: "streak", value: 100 },
  },
  // Performance Badges
  perfect_score: {
    id: "perfect_score",
    name: "Perfect Score",
    description: "Score 100% on a quiz",
    icon: "🎯",
    rarity: "rare" as const,
    category: "performance" as const,
    requirement: { type: "perfect_score", value: 1 },
  },
  speed_demon: {
    id: "speed_demon",
    name: "Speed Demon",
    description: "Complete 10 quizzes with fast answers",
    icon: "⚡",
    rarity: "epic" as const,
    category: "performance" as const,
    requirement: { type: "fast_answers", value: 10 },
  },
  // Volume Badges
  questions_100: {
    id: "questions_100",
    name: "Centurion",
    description: "Answer 100 questions",
    icon: "💪",
    rarity: "common" as const,
    category: "volume" as const,
    requirement: { type: "questions", value: 100 },
  },
  questions_1000: {
    id: "questions_1000",
    name: "Thousand Club",
    description: "Answer 1,000 questions",
    icon: "🏆",
    rarity: "rare" as const,
    category: "volume" as const,
    requirement: { type: "questions", value: 1000 },
  },
  questions_10000: {
    id: "questions_10000",
    name: "Ten Thousand Master",
    description: "Answer 10,000 questions",
    icon: "👑",
    rarity: "legendary" as const,
    category: "volume" as const,
    requirement: { type: "questions", value: 10000 },
  },
  // Mastery Badges
  mastery_ga: {
    id: "mastery_ga",
    name: "General Awareness Master",
    description: "Achieve 90%+ accuracy in General Awareness",
    icon: "🌍",
    rarity: "epic" as const,
    category: "mastery" as const,
    requirement: { type: "subject_mastery", subject: "General Awareness", accuracy: 90 },
  },
  mastery_qa: {
    id: "mastery_qa",
    name: "Quantitative Aptitude Master",
    description: "Achieve 90%+ accuracy in Quantitative Aptitude",
    icon: "🔢",
    rarity: "epic" as const,
    category: "mastery" as const,
    requirement: { type: "subject_mastery", subject: "Quantitative Aptitude", accuracy: 90 },
  },
  mastery_eng: {
    id: "mastery_eng",
    name: "English Language Master",
    description: "Achieve 90%+ accuracy in English Language",
    icon: "📖",
    rarity: "epic" as const,
    category: "mastery" as const,
    requirement: { type: "subject_mastery", subject: "English Language", accuracy: 90 },
  },
  mastery_reasoning: {
    id: "mastery_reasoning",
    name: "Reasoning Ability Master",
    description: "Achieve 90%+ accuracy in Reasoning Ability",
    icon: "🧩",
    rarity: "epic" as const,
    category: "mastery" as const,
    requirement: { type: "subject_mastery", subject: "Reasoning Ability", accuracy: 90 },
  },
  // Level Badges
  level_10: {
    id: "level_10",
    name: "Level 10 Achiever",
    description: "Reach level 10",
    icon: "🌟",
    rarity: "rare" as const,
    category: "performance" as const,
    requirement: { type: "level", value: 10 },
  },
  level_25: {
    id: "level_25",
    name: "Level 25 Champion",
    description: "Reach level 25",
    icon: "💎",
    rarity: "epic" as const,
    category: "performance" as const,
    requirement: { type: "level", value: 25 },
  },
  level_50: {
    id: "level_50",
    name: "Level 50 Legend",
    description: "Reach level 50",
    icon: "👑",
    rarity: "legendary" as const,
    category: "performance" as const,
    requirement: { type: "level", value: 50 },
  },
} as const;

// Quiz Mode Configuration
export const QUIZ_MODE_CONFIG = {
  practice: {
    name: "Practice Mode",
    description: "Learn with instant feedback",
    showAnswers: true,
    timeLimit: false,
  },
  test: {
    name: "Test Mode",
    description: "Simulated exam conditions",
    showAnswers: false,
    timeLimit: true,
  },
  speed: {
    name: "Speed Challenge",
    description: "Time-based practice",
    showAnswers: true,
    timeLimit: true,
  },
  daily: {
    name: "Daily Challenge",
    description: "Daily practice goals",
    showAnswers: true,
    timeLimit: false,
  },
} as const;

