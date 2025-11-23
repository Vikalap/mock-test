import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { QuizResult, Subject, SubjectProgress, TopicProgress, UserProgress } from "@/types";
import { calculateAccuracy } from "@/lib/utils";
import { SUBJECTS_DATA } from "@/lib/constants";

interface ProgressState {
  quizHistory: QuizResult[];
  progress: UserProgress;
  addQuizResult: (result: QuizResult) => void;
  getSubjectProgress: (subject: Subject) => SubjectProgress | null;
  getTopicProgress: (topicId: string) => TopicProgress | null;
  getWeakAreas: () => TopicProgress[];
  calculateOverallProgress: () => void;
}

const getInitialProgress = (): UserProgress => {
  const subjectProgress = new Map<Subject, SubjectProgress>();
  const topicProgress = new Map<string, TopicProgress>();
  
  SUBJECTS_DATA.forEach((subjectData) => {
    subjectProgress.set(subjectData.name, {
      subject: subjectData.name,
      totalQuestions: 0,
      correctAnswers: 0,
      accuracy: 0,
      topicsCompleted: 0,
      totalTopics: subjectData.topics.length,
    });
    
    subjectData.topics.forEach((topic) => {
      topicProgress.set(topic.id, {
        topicId: topic.id,
        topicName: topic.name,
        subject: subjectData.name,
        totalQuestions: 0,
        correctAnswers: 0,
        accuracy: 0,
        timesPracticed: 0,
        isWeakArea: false,
      });
    });
  });
  
  return {
    overallAccuracy: 0,
    totalQuestionsAnswered: 0,
    totalQuizzesCompleted: 0,
    subjectProgress,
    topicProgress,
    weakAreas: [],
  };
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      quizHistory: [],
      progress: getInitialProgress(),
      
      addQuizResult: (result: QuizResult) => {
        const history = [...get().quizHistory, result];
        const progress = { ...get().progress };
        
        // Update overall stats
        progress.totalQuizzesCompleted++;
        progress.totalQuestionsAnswered += result.totalQuestions;
        
        // Update subject progress
        const subjectProg = progress.subjectProgress.get(result.subject);
        if (subjectProg) {
          subjectProg.totalQuestions += result.totalQuestions;
          subjectProg.correctAnswers += result.correctAnswers;
          subjectProg.accuracy = calculateAccuracy(
            subjectProg.correctAnswers,
            subjectProg.totalQuestions
          );
        }
        
        // Update topic progress
        const topicProg = progress.topicProgress.get(result.topic);
        if (topicProg) {
          topicProg.totalQuestions += result.totalQuestions;
          topicProg.correctAnswers += result.correctAnswers;
          topicProg.accuracy = calculateAccuracy(
            topicProg.correctAnswers,
            topicProg.totalQuestions
          );
          topicProg.timesPracticed++;
          topicProg.lastPracticed = result.completedAt;
          topicProg.isWeakArea = topicProg.accuracy < 70;
        }
        
        // Recalculate overall accuracy
        let totalCorrect = 0;
        let totalQuestions = 0;
        progress.subjectProgress.forEach((subjProg) => {
          totalCorrect += subjProg.correctAnswers;
          totalQuestions += subjProg.totalQuestions;
        });
        progress.overallAccuracy = calculateAccuracy(totalCorrect, totalQuestions);
        
        // Update weak areas
        const weakAreas: TopicProgress[] = [];
        progress.topicProgress.forEach((topicProg) => {
          if (topicProg.isWeakArea && topicProg.totalQuestions > 0) {
            weakAreas.push(topicProg);
          }
        });
        progress.weakAreas = weakAreas;
        
        set({ quizHistory: history, progress });
      },
      
      getSubjectProgress: (subject: Subject) => {
        return get().progress.subjectProgress.get(subject) || null;
      },
      
      getTopicProgress: (topicId: string) => {
        return get().progress.topicProgress.get(topicId) || null;
      },
      
      getWeakAreas: () => {
        return get().progress.weakAreas;
      },
      
      calculateOverallProgress: () => {
        const progress = { ...get().progress };
        
        let totalCorrect = 0;
        let totalQuestions = 0;
        progress.subjectProgress.forEach((subjProg) => {
          totalCorrect += subjProg.correctAnswers;
          totalQuestions += subjProg.totalQuestions;
        });
        progress.overallAccuracy = calculateAccuracy(totalCorrect, totalQuestions);
        
        set({ progress });
      },
    }),
    {
      name: "progress-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

