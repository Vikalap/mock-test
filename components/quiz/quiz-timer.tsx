"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Clock, AlertTriangle } from "lucide-react";
import { formatTime } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface QuizTimerProps {
  timeLimit: number; // in seconds
  onTimeUp: () => void;
  isRunning: boolean;
}

export function QuizTimer({ timeLimit, onTimeUp, isRunning }: QuizTimerProps) {
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [isWarning, setIsWarning] = useState(false);
  const [isCritical, setIsCritical] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, onTimeUp]);

  useEffect(() => {
    const percentage = (timeLeft / timeLimit) * 100;
    setIsWarning(percentage <= 30 && percentage > 10);
    setIsCritical(percentage <= 10);
  }, [timeLeft, timeLimit]);

  const percentage = (timeLeft / timeLimit) * 100;

  return (
    <Card className={cn(
      "w-full",
      isCritical && "border-red-500 bg-red-50 dark:bg-red-950",
      isWarning && !isCritical && "border-yellow-500 bg-yellow-50 dark:bg-yellow-950"
    )}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Clock className={cn(
              "h-5 w-5",
              isCritical && "text-red-500",
              isWarning && !isCritical && "text-yellow-500"
            )} />
            <span className={cn(
              "text-lg font-semibold",
              isCritical && "text-red-500",
              isWarning && !isCritical && "text-yellow-500"
            )}>
              {formatTime(timeLeft)}
            </span>
          </div>
          {isCritical && (
            <div className="flex items-center gap-1 text-red-500">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm">Time running out!</span>
            </div>
          )}
        </div>
        <Progress value={percentage} className={cn(
          isCritical && "bg-red-200",
          isWarning && !isCritical && "bg-yellow-200"
        )} />
      </CardContent>
    </Card>
  );
}

