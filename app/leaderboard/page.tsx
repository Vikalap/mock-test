"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { generateMockLeaderboard } from "@/lib/mock-data";
import { Trophy, Medal, Award } from "lucide-react";
import { useUserStore } from "@/stores/user-store";

export default function LeaderboardPage() {
  const { user } = useUserStore();
  const leaderboard = generateMockLeaderboard(50);

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
    if (rank === 3) return <Award className="h-5 w-5 text-orange-500" />;
    return <span className="text-muted-foreground">#{rank}</span>;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Leaderboard</h1>
        <p className="text-muted-foreground">Compete with other learners</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top Performers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {leaderboard.map((entry) => {
              const isCurrentUser = user && entry.userId === user.id;
              return (
                <div
                  key={entry.userId}
                  className={`flex items-center gap-4 p-4 rounded-lg border transition-all duration-300 ${
                    isCurrentUser 
                      ? "bg-primary/10 border-primary hover:bg-primary/20 hover:shadow-lg hover:scale-[1.02]" 
                      : "hover:bg-accent/50 hover:border-primary/30 hover:shadow-md hover:scale-[1.01] cursor-pointer"
                  }`}
                >
                  <div className="w-12 text-center">
                    {getRankIcon(entry.rank)}
                  </div>
                  <Avatar>
                    <AvatarFallback>
                      {entry.username.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-semibold">
                      {entry.username}
                      {isCurrentUser && (
                        <Badge variant="default" className="ml-2">You</Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Level {entry.level} • {entry.overallAccuracy}% accuracy
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{entry.totalXP.toLocaleString()} XP</div>
                    <div className="text-sm text-muted-foreground">
                      {entry.questionsCompleted} questions
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

