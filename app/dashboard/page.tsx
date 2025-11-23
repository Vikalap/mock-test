"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useUserStore } from "@/stores/user-store";
import { useProgressStore } from "@/stores/progress-store";
import { getXpProgress, formatDate } from "@/lib/utils";
import { LEVEL_NAMES } from "@/lib/constants";
import { Trophy, TrendingUp, Target, BookOpen, Award, Flame } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useUserStore();
  const { progress } = useProgressStore();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!user || !isAuthenticated) {
    return null;
  }

  const xpProgress = getXpProgress(user.totalXP, user.level);
  const levelName = LEVEL_NAMES[Math.min(user.level - 1, LEVEL_NAMES.length - 1)] || "Beginner";

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {user.username}!</p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="hover:shadow-xl hover:scale-105 hover:border-primary/50 transition-all duration-300 cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium group-hover:text-primary transition-colors duration-300">Level</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground group-hover:text-yellow-500 group-hover:scale-110 transition-all duration-300" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold group-hover:text-primary transition-colors duration-300">{user.level}</div>
            <p className="text-xs text-muted-foreground">{levelName}</p>
            <Progress value={xpProgress.percentage} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {xpProgress.current} / {xpProgress.required} XP to next level
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-105 hover:border-green-500/50 transition-all duration-300 cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium group-hover:text-green-500 transition-colors duration-300">Total XP</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground group-hover:text-green-500 group-hover:scale-110 transition-all duration-300" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold group-hover:text-green-500 transition-colors duration-300">{user.totalXP.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Experience points</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-105 hover:border-blue-500/50 transition-all duration-300 cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium group-hover:text-blue-500 transition-colors duration-300">Accuracy</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground group-hover:text-blue-500 group-hover:scale-110 transition-all duration-300" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold group-hover:text-blue-500 transition-colors duration-300">{progress.overallAccuracy}%</div>
            <p className="text-xs text-muted-foreground">Overall accuracy</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-105 hover:border-orange-500/50 transition-all duration-300 cursor-pointer group">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium group-hover:text-orange-500 transition-colors duration-300">Current Streak</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground group-hover:text-orange-500 group-hover:scale-110 transition-all duration-300" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold group-hover:text-orange-500 transition-colors duration-300">{user.currentStreak} days</div>
            <p className="text-xs text-muted-foreground">Longest: {user.longestStreak} days</p>
          </CardContent>
        </Card>
      </div>

      {/* Subject Progress */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Subject Progress</CardTitle>
            <CardDescription>Your performance across subjects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Array.from(progress.subjectProgress.entries()).map(([subject, subjProgress]) => (
                <div key={subject}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{subject}</span>
                    <span className="text-sm text-muted-foreground">
                      {subjProgress.accuracy}%
                    </span>
                  </div>
                  <Progress value={subjProgress.accuracy} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">
                    {subjProgress.correctAnswers} / {subjProgress.totalQuestions} correct
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Badges</CardTitle>
            <CardDescription>Your latest achievements</CardDescription>
          </CardHeader>
          <CardContent>
            {user.badges.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {user.badges.slice(-6).map((badge) => (
                  <Badge key={badge.id} variant={badge.rarity} className="text-sm py-1 px-3">
                    {badge.icon} {badge.name}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No badges yet. Start practicing!</p>
            )}
            <Link href="/profile">
              <Button variant="outline" className="mt-4 w-full">
                View All Badges
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Weak Areas */}
      {progress.weakAreas.length > 0 && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Weak Areas</CardTitle>
            <CardDescription>Topics that need more practice</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {progress.weakAreas.map((area) => (
                <Link key={area.topicId} href={`/practice?subject=${area.subject}&topic=${area.topicId}`}>
                  <Card className="hover:shadow-xl hover:scale-105 hover:border-red-500/50 transition-all duration-300 cursor-pointer group">
                    <CardContent className="p-4">
                      <div className="font-semibold mb-1 group-hover:text-red-500 transition-colors duration-300">{area.topicName}</div>
                      <div className="text-sm text-muted-foreground mb-2 group-hover:text-foreground/80 transition-colors duration-300">
                        {area.accuracy}% accuracy
                      </div>
                      <Progress value={area.accuracy} className="h-1" />
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Link href="/practice">
              <Button className="hover:scale-110 hover:shadow-xl transition-all duration-300">
                <BookOpen className="h-4 w-4 mr-2" />
                Start Practicing
              </Button>
            </Link>
            <Link href="/leaderboard">
              <Button variant="outline" className="hover:scale-110 hover:shadow-xl hover:bg-primary/10 hover:border-primary hover:text-primary transition-all duration-300">
                <Trophy className="h-4 w-4 mr-2" />
                View Leaderboard
              </Button>
            </Link>
            <Link href="/profile">
              <Button variant="outline" className="hover:scale-110 hover:shadow-xl hover:bg-primary/10 hover:border-primary hover:text-primary transition-all duration-300">
                <Award className="h-4 w-4 mr-2" />
                View Profile
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

