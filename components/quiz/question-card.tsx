"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bookmark, BookmarkCheck, Clock } from "lucide-react";
import type { Question } from "@/types";
import { useUserStore } from "@/stores/user-store";
import { cn } from "@/lib/utils";
import { formatTime } from "@/lib/utils";

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer?: number;
  onAnswerSelect: (answerIndex: number) => void;
  timeSpent: number;
  showResult?: boolean;
  mode: "practice" | "test" | "speed" | "daily";
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  timeSpent,
  showResult = false,
  mode,
}: QuestionCardProps) {
  const [startTime] = useState(Date.now());
  const { user, addBookmark, removeBookmark } = useUserStore();
  const isBookmarked = user?.bookmarks.includes(question.id) || false;
  const isCorrect = selectedAnswer === question.correctAnswer;
  const showAnswers = mode === "practice" || mode === "speed" || mode === "daily" || showResult;

  const handleBookmark = () => {
    if (isBookmarked) {
      removeBookmark(question.id);
    } else {
      addBookmark(question.id);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline">
                Question {questionNumber} of {totalQuestions}
              </Badge>
              <Badge variant="outline" className="capitalize">
                {question.difficulty}
              </Badge>
              {showAnswers && showResult && (
                <Badge variant={isCorrect ? "default" : "destructive"}>
                  {isCorrect ? "Correct" : "Incorrect"}
                </Badge>
              )}
            </div>
            <CardTitle className="text-lg">{question.question}</CardTitle>
            <CardDescription className="flex items-center gap-2 mt-2">
              <Clock className="h-4 w-4" />
              Time: {formatTime(timeSpent)}
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBookmark}
            className="ml-4 hover:bg-primary/10 hover:scale-110 transition-all duration-300"
          >
            {isBookmarked ? (
              <BookmarkCheck className="h-5 w-5 text-primary" />
            ) : (
              <Bookmark className="h-5 w-5 hover:text-primary transition-colors duration-300" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrectOption = index === question.correctAnswer;
              const showCorrect = showAnswers && (showResult || isSelected);

              return (
                <Button
                  key={index}
                  variant={isSelected ? "default" : "outline"}
                  className={cn(
                    "w-full justify-start text-left h-auto py-3 px-4 transition-all duration-300",
                    showCorrect && isCorrectOption && "bg-green-500 hover:bg-green-600 hover:scale-105",
                    showCorrect && isSelected && !isCorrectOption && "bg-red-500 hover:bg-red-600 hover:scale-105",
                    !showResult && isSelected && "ring-2 ring-primary",
                    !showResult && !isSelected && "hover:bg-primary/10 hover:border-primary hover:text-primary hover:scale-[1.02]"
                  )}
                  onClick={() => !showResult && onAnswerSelect(index)}
                  disabled={showResult}
                >
                <span className="font-semibold mr-2">{String.fromCharCode(65 + index)}.</span>
                <span className="flex-1">{option}</span>
                {showCorrect && isCorrectOption && (
                  <span className="ml-2">✓</span>
                )}
                {showCorrect && isSelected && !isCorrectOption && (
                  <span className="ml-2">✗</span>
                )}
              </Button>
            );
          })}
        </div>

        {showAnswers && showResult && (
          <div className="mt-4 p-4 bg-muted rounded-lg">
            <p className="text-sm font-semibold mb-1">Explanation:</p>
            <p className="text-sm text-muted-foreground">{question.explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

