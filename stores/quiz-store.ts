import { create } from "zustand";
import type { QuizSession, Question, QuizResult, ExamType, Subject, QuizMode } from "@/types";
import { generateId } from "@/lib/utils";
import { calculateQuizXp, getFastAnswerBonus, calculateAccuracy } from "@/lib/utils";

interface QuizState {
  currentSession: QuizSession | null;
  lastResult: QuizResult | null;
  startQuiz: (
    examType: ExamType,
    subject: Subject,
    topic: string,
    questions: Question[],
    mode: QuizMode
  ) => void;
  answerQuestion: (questionId: string, answerIndex: number, timeSpent: number) => void;
  finishQuiz: () => QuizResult | null;
  resetQuiz: () => void;
  clearLastResult: () => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
  currentSession: null,
  lastResult: null,
  
  startQuiz: (examType, subject, topic, questions, mode) => {
    const session: QuizSession = {
      id: generateId(),
      examType,
      subject,
      topic,
      mode,
      questions,
      answers: new Map(),
      startTime: new Date(),
      timeSpent: 0,
      questionTimes: new Map(),
    };
    
    set({ currentSession: session });
  },
  
  answerQuestion: (questionId: string, answerIndex: number, timeSpent: number) => {
    const session = get().currentSession;
    if (!session) return;
    
    const newAnswers = new Map(session.answers);
    newAnswers.set(questionId, answerIndex);
    
    const newQuestionTimes = new Map(session.questionTimes);
    newQuestionTimes.set(questionId, timeSpent);
    
    set({
      currentSession: {
        ...session,
        answers: newAnswers,
        questionTimes: newQuestionTimes,
        timeSpent: session.timeSpent + timeSpent,
      },
    });
  },
  
  finishQuiz: () => {
    const session = get().currentSession;
    if (!session) return null;
    
    let correctAnswers = 0;
    let fastAnswerCount = 0;
    const badgesEarned: string[] = [];
    
    session.questions.forEach((question) => {
      const userAnswer = session.answers.get(question.id);
      const timeSpent = session.questionTimes.get(question.id) || 0;
      
      if (userAnswer === question.correctAnswer) {
        correctAnswers++;
      }
      
      // Check for fast answer bonus
      const fastBonus = getFastAnswerBonus(timeSpent);
      if (fastBonus.xpBonus > 0) {
        fastAnswerCount++;
        if (fastBonus.badgeName && !badgesEarned.includes(fastBonus.badgeName)) {
          badgesEarned.push(fastBonus.badgeName);
        }
      }
    });
    
    const totalQuestions = session.questions.length;
    const incorrectAnswers = totalQuestions - correctAnswers;
    const accuracy = calculateAccuracy(correctAnswers, totalQuestions);
    const isPerfect = accuracy === 100;
    
    // Calculate XP
    const baseXP = calculateQuizXp(
      correctAnswers,
      totalQuestions,
      session.timeSpent,
      fastAnswerCount,
      isPerfect
    );
    
    // Add fast answer bonuses
    let totalFastBonus = 0;
    session.questionTimes.forEach((timeSpent) => {
      const bonus = getFastAnswerBonus(timeSpent);
      totalFastBonus += bonus.xpBonus;
    });
    
    const xpEarned = baseXP + totalFastBonus;
    
    const result: QuizResult = {
      sessionId: session.id,
      examType: session.examType,
      subject: session.subject,
      topic: session.topic,
      mode: session.mode,
      totalQuestions,
      correctAnswers,
      incorrectAnswers,
      accuracy,
      timeSpent: session.timeSpent,
      xpEarned,
      badgesEarned,
      completedAt: new Date(),
      fastAnswerCount,
      averageTimePerQuestion: session.timeSpent / totalQuestions,
    };
    
    set({ currentSession: null, lastResult: result });
    return result;
  },
  
  resetQuiz: () => {
    set({ currentSession: null });
  },
  
  clearLastResult: () => {
    set({ lastResult: null });
  },
}));

