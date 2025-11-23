"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { QuizResults } from "@/components/quiz/quiz-results";
import { useProgressStore } from "@/stores/progress-store";
import { useQuizStore } from "@/stores/quiz-store";
import type { QuizResult } from "@/types";

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { quizHistory } = useProgressStore();
  const { lastResult, clearLastResult } = useQuizStore();
  const [result, setResult] = useState<QuizResult | null>(null);

  useEffect(() => {
    // First, try to get from lastResult (most recent)
    if (lastResult) {
      setResult(lastResult);
      return;
    }

    const sessionId = searchParams.get("sessionId");
    if (sessionId) {
      // Try to find in history (most recent first)
      const foundResult = [...quizHistory].reverse().find((r) => r.sessionId === sessionId);
      if (foundResult) {
        setResult(foundResult);
      } else {
        // If not found, redirect to dashboard
        router.push("/dashboard");
      }
    } else {
      // If no sessionId, try to get the most recent result
      if (quizHistory.length > 0) {
        setResult(quizHistory[quizHistory.length - 1]);
      } else {
        router.push("/dashboard");
      }
    }
  }, [searchParams, quizHistory, router, lastResult]);

  useEffect(() => {
    // Clear lastResult after component unmounts
    return () => {
      clearLastResult();
    };
  }, [clearLastResult]);

  if (!result) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p>Loading results...</p>
      </div>
    );
  }

  return <QuizResults result={result} />;
}

