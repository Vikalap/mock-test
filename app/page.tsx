"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EXAM_CATEGORIES } from "@/lib/constants";
import { BookOpen, Trophy, TrendingUp, Award } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Master SSC Exams with Gamified Learning
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Prepare for SSC CGL, CHSL, MTS, and CPO exams with interactive practice tests, 
          track your progress, earn XP, unlock badges, and compete on leaderboards.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/practice">
            <Button size="lg" className="text-lg px-8 hover:scale-110 hover:shadow-2xl transition-all duration-300 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500">
              <BookOpen className="h-5 w-5 mr-2" />
              Start Practicing
            </Button>
          </Link>
          <Link href="/leaderboard">
            <Button size="lg" variant="outline" className="text-lg px-8 hover:scale-110 hover:shadow-xl hover:bg-primary/10 hover:border-primary hover:text-primary transition-all duration-300 border-2">
              <Trophy className="h-5 w-5 mr-2" />
              View Leaderboard
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-xl hover:scale-105 hover:border-primary/50 transition-all duration-300 cursor-pointer group">
            <CardHeader>
              <Trophy className="h-10 w-10 text-yellow-500 mb-2 group-hover:scale-110 group-hover:text-yellow-400 transition-all duration-300" />
              <CardTitle className="group-hover:text-primary transition-colors duration-300">Gamification</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="group-hover:text-foreground/80 transition-colors duration-300">
                Earn XP, level up, and unlock badges as you progress through your exam preparation journey.
              </CardDescription>
            </CardContent>
          </Card>
          <Card className="hover:shadow-xl hover:scale-105 hover:border-green-500/50 transition-all duration-300 cursor-pointer group">
            <CardHeader>
              <TrendingUp className="h-10 w-10 text-green-500 mb-2 group-hover:scale-110 group-hover:text-green-400 transition-all duration-300" />
              <CardTitle className="group-hover:text-green-500 transition-colors duration-300">Track Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="group-hover:text-foreground/80 transition-colors duration-300">
                Monitor your performance with detailed analytics and identify your weak areas.
              </CardDescription>
            </CardContent>
          </Card>
          <Card className="hover:shadow-xl hover:scale-105 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group">
            <CardHeader>
              <Award className="h-10 w-10 text-purple-500 mb-2 group-hover:scale-110 group-hover:text-purple-400 transition-all duration-300" />
              <CardTitle className="group-hover:text-purple-500 transition-colors duration-300">Fast Answer Rewards</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="group-hover:text-foreground/80 transition-colors duration-300">
                Get bonus XP for answering questions quickly and accurately.
              </CardDescription>
            </CardContent>
          </Card>
          <Card className="hover:shadow-xl hover:scale-105 hover:border-blue-500/50 transition-all duration-300 cursor-pointer group">
            <CardHeader>
              <BookOpen className="h-10 w-10 text-blue-500 mb-2 group-hover:scale-110 group-hover:text-blue-400 transition-all duration-300" />
              <CardTitle className="group-hover:text-blue-500 transition-colors duration-300">Comprehensive Coverage</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="group-hover:text-foreground/80 transition-colors duration-300">
                Practice questions across all SSC exam subjects and topics.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Exam Categories Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your Exam</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXAM_CATEGORIES.map((exam) => (
            <Link key={exam.id} href={`/practice?exam=${exam.id}`}>
              <Card className="hover:shadow-xl hover:scale-105 hover:border-primary/50 transition-all duration-300 cursor-pointer h-full group">
                <CardHeader>
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">{exam.icon}</div>
                  <CardTitle className="group-hover:text-primary transition-colors duration-300">{exam.name}</CardTitle>
                  <CardDescription className="group-hover:text-foreground/80 transition-colors duration-300">{exam.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    Start Practicing
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
