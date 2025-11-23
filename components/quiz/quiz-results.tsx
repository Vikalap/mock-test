"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useProgressStore } from "@/stores/progress-store";
import { useUserStore } from "@/stores/user-store";
import { Trophy, Award, TrendingUp, Clock, Target, Home, RotateCcw } from "lucide-react";
import { formatTime } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import confetti from "canvas-confetti";
import Link from "next/link";
import type { QuizResult } from "@/types";

interface QuizResultsProps {
  result: QuizResult;
}

export function QuizResults({ result }: QuizResultsProps) {
  const router = useRouter();
  const { addQuizResult } = useProgressStore();
  const { addXP, checkBadgeUnlocks, updateStreak } = useUserStore();

  useEffect(() => {
    // Add result to progress
    addQuizResult(result);
    
    // Add XP to user
    addXP(result.xpEarned);
    
    // Check for badge unlocks
    checkBadgeUnlocks(result);
    
    // Update streak
    updateStreak();
    
    // Celebrate if perfect score
    if (result.accuracy === 100) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, []);

  const handleRetake = () => {
    router.push(`/practice?subject=${result.subject}&topic=${result.topic}`);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">Exam Completed!</h1>
        <p className="text-muted-foreground">Great job on completing the exam</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-8">
        <Card className="hover:shadow-xl hover:scale-105 hover:border-blue-500/50 transition-all duration-300 group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 group-hover:text-blue-500 transition-colors duration-300">
              <Target className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold mb-2 group-hover:text-blue-500 transition-colors duration-300">
              {result.correctAnswers} / {result.totalQuestions}
            </div>
            <Progress value={result.accuracy} className="h-2 mb-2" />
            <p className="text-sm text-muted-foreground">
              {result.accuracy}% Accuracy
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-105 hover:border-primary/50 transition-all duration-300 group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
              <Trophy className="h-5 w-5 group-hover:scale-110 group-hover:text-yellow-500 transition-all duration-300" />
              XP Earned
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
              +{result.xpEarned} XP
            </div>
            <p className="text-sm text-muted-foreground">
              Added to your total XP
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-105 hover:border-green-500/50 transition-all duration-300 group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 group-hover:text-green-500 transition-colors duration-300">
              <Clock className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              Time Spent
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2 group-hover:text-green-500 transition-colors duration-300">
              {formatTime(result.timeSpent)}
            </div>
            <p className="text-sm text-muted-foreground">
              Average: {formatTime(result.averageTimePerQuestion)} per question
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-105 hover:border-purple-500/50 transition-all duration-300 group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 group-hover:text-purple-500 transition-colors duration-300">
              <Award className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              Fast Answers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2 group-hover:text-purple-500 transition-colors duration-300">
              {result.fastAnswerCount}
            </div>
            <p className="text-sm text-muted-foreground">
              Questions answered quickly
            </p>
          </CardContent>
        </Card>
      </div>

      {result.badgesEarned.length > 0 && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Badges Earned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {result.badgesEarned.map((badge, index) => (
                <Badge key={index} variant="default" className="text-sm py-1 px-3">
                  {badge}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button onClick={handleRetake} variant="outline" size="lg" className="hover:scale-110 hover:shadow-xl hover:bg-primary/10 hover:border-primary hover:text-primary transition-all duration-300">
          <RotateCcw className="h-4 w-4 mr-2" />
          Retake Exam
        </Button>
        <Link href="/dashboard">
          <Button size="lg" className="hover:scale-110 hover:shadow-xl transition-all duration-300">
            <TrendingUp className="h-4 w-4 mr-2" />
            View Dashboard
          </Button>
        </Link>
        <Link href="/practice">
          <Button variant="outline" size="lg" className="hover:scale-110 hover:shadow-xl hover:bg-primary/10 hover:border-primary hover:text-primary transition-all duration-300">
            <Home className="h-4 w-4 mr-2" />
            Back to Practice
          </Button>
        </Link>
      </div>
    </div>
  );
}

