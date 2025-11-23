"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { QuizInterface } from "@/components/quiz/quiz-interface";
import { useQuizStore } from "@/stores/quiz-store";
import { QUIZ_MODE_CONFIG } from "@/lib/constants";

export default function QuizPage() {
  const router = useRouter();
  const { currentSession } = useQuizStore();

  useEffect(() => {
    if (!currentSession) {
      router.push("/practice");
    }
  }, [currentSession, router]);

  if (!currentSession) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p>No active quiz session. Redirecting...</p>
      </div>
    );
  }

  const modeConfig = QUIZ_MODE_CONFIG[currentSession.mode];
  const timeLimit = modeConfig.timeLimit ? currentSession.questions.length * 60 : undefined;

  return (
    <div className="min-h-screen bg-background">
      <QuizInterface
        questions={currentSession.questions}
        mode={currentSession.mode}
        timeLimit={timeLimit}
      />
    </div>
  );
}

