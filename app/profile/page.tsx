"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUserStore } from "@/stores/user-store";
import { useProgressStore } from "@/stores/progress-store";
import { getXpProgress, formatDate } from "@/lib/utils";
import { LEVEL_NAMES } from "@/lib/constants";
import { Trophy, Award, Target, Flame } from "lucide-react";
import { getBadgeRarityColor } from "@/lib/utils";

export default function ProfilePage() {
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

  const badgesByCategory = {
    streak: user.badges.filter((b) => b.category === "streak"),
    performance: user.badges.filter((b) => b.category === "performance"),
    volume: user.badges.filter((b) => b.category === "volume"),
    mastery: user.badges.filter((b) => b.category === "mastery"),
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Profile</h1>
      </div>

      {/* Profile Header */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="text-2xl">
                {user.username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-2">{user.username}</h2>
              <p className="text-muted-foreground mb-4">{user.email}</p>
              <div className="flex items-center gap-4">
                <Badge variant="default" className="text-lg py-1 px-3">
                  Level {user.level} - {levelName}
                </Badge>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Trophy className="h-4 w-4" />
                  <span>{user.totalXP.toLocaleString()} XP</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Flame className="h-4 w-4" />
                  <span>{user.currentStreak} day streak</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="badges" className="w-full">
        <TabsList>
          <TabsTrigger value="badges">Badges</TabsTrigger>
          <TabsTrigger value="stats">Statistics</TabsTrigger>
          <TabsTrigger value="progress">Progress</TabsTrigger>
        </TabsList>

        <TabsContent value="badges" className="mt-6">
          <div className="space-y-6">
            {Object.entries(badgesByCategory).map(([category, badges]) => (
              <Card key={category}>
                <CardHeader>
                  <CardTitle className="capitalize">{category} Badges</CardTitle>
                  <CardDescription>
                    {badges.length} {category} badge{badges.length !== 1 ? "s" : ""} unlocked
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {badges.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {badges.map((badge) => (
                        <Card key={badge.id} className="hover:shadow-xl hover:scale-105 hover:border-primary/50 transition-all duration-300 cursor-pointer group">
                          <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                              <div className="text-3xl group-hover:scale-110 transition-transform duration-300">{badge.icon}</div>
                              <div className="flex-1">
                                <div className="font-semibold group-hover:text-primary transition-colors duration-300">{badge.name}</div>
                                <div className="text-sm text-muted-foreground mb-2 group-hover:text-foreground/80 transition-colors duration-300">
                                  {badge.description}
                                </div>
                                <Badge variant={badge.rarity} className="text-xs group-hover:scale-110 transition-transform duration-300">
                                  {badge.rarity}
                                </Badge>
                              </div>
                            </div>
                            <div className="text-xs text-muted-foreground mt-2">
                              Unlocked: {formatDate(badge.unlockedAt)}
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No {category} badges yet.</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="stats" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Overall Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Total Questions</div>
                  <div className="text-2xl font-bold">{progress.totalQuestionsAnswered}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Quizzes Completed</div>
                  <div className="text-2xl font-bold">{progress.totalQuizzesCompleted}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Overall Accuracy</div>
                  <div className="text-2xl font-bold">{progress.overallAccuracy}%</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Current Streak</div>
                  <div className="text-2xl font-bold">{user.currentStreak} days</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Longest Streak</div>
                  <div className="text-2xl font-bold">{user.longestStreak} days</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Level Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="text-sm text-muted-foreground mb-2">
                    Progress to Level {user.level + 1}
                  </div>
                  <div className="text-3xl font-bold mb-2">
                    {xpProgress.current} / {xpProgress.required} XP
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {xpProgress.percentage.toFixed(1)}% complete
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="progress" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Subject-wise Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.from(progress.subjectProgress.entries()).map(([subject, subjProgress]) => (
                  <div key={subject}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{subject}</span>
                      <span className="text-sm text-muted-foreground">
                        {subjProgress.accuracy}% accuracy
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground mb-1">
                      {subjProgress.correctAnswers} / {subjProgress.totalQuestions} correct
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {subjProgress.topicsCompleted} / {subjProgress.totalTopics} topics completed
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

