"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { QuestionCard } from "./question-card";
import { QuizTimer } from "./quiz-timer";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useQuizStore } from "@/stores/quiz-store";
import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import type { Question } from "@/types";

interface QuizInterfaceProps {
  questions: Question[];
  mode: "practice" | "test" | "speed" | "daily";
  timeLimit?: number; // in seconds
}

export function QuizInterface({ questions, mode, timeLimit }: QuizInterfaceProps) {
  const router = useRouter();
  const { currentSession, answerQuestion, finishQuiz } = useQuizStore();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [answers, setAnswers] = useState<Map<string, number>>(new Map());
  const [questionTimes, setQuestionTimes] = useState<Map<string, number>>(new Map());

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const hasAnswered = answers.has(currentQuestion.id);
  const selectedAnswer = answers.get(currentQuestion.id);

  useEffect(() => {
    setQuestionStartTime(Date.now());
  }, [currentQuestionIndex]);

  const handleAnswerSelect = (answerIndex: number) => {
    const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
    
    const newAnswers = new Map(answers);
    newAnswers.set(currentQuestion.id, answerIndex);
    setAnswers(newAnswers);
    
    const newQuestionTimes = new Map(questionTimes);
    newQuestionTimes.set(currentQuestion.id, timeSpent);
    setQuestionTimes(newQuestionTimes);
    
    answerQuestion(currentQuestion.id, answerIndex, timeSpent);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleFinish = () => {
    const result = finishQuiz();
    if (result) {
      router.push(`/quiz/results?sessionId=${result.sessionId}`);
    }
  };

  const handleTimeUp = () => {
    handleFinish();
  };

  const allAnswered = answers.size === questions.length;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold">Exam in Progress</h2>
          <span className="text-sm text-muted-foreground">
            {currentQuestionIndex + 1} / {questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {timeLimit && mode !== "practice" && (
        <div className="mb-6">
          <QuizTimer
            timeLimit={timeLimit}
            onTimeUp={handleTimeUp}
            isRunning={true}
          />
        </div>
      )}

      <QuestionCard
        question={currentQuestion}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={questions.length}
        selectedAnswer={selectedAnswer}
        onAnswerSelect={handleAnswerSelect}
        timeSpent={questionTimes.get(currentQuestion.id) || 0}
        mode={mode}
      />

      <div className="flex items-center justify-between mt-6">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        <div className="flex gap-2">
          {allAnswered && (
            <Button onClick={handleFinish} className="bg-green-600 hover:bg-green-700">
              <CheckCircle className="h-4 w-4 mr-2" />
              Finish Exam
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!hasAnswered && mode !== "practice"}
          >
            {currentQuestionIndex === questions.length - 1 ? "Finish" : "Next"}
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}

