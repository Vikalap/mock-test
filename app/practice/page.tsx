"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SUBJECTS_DATA, QUIZ_MODE_CONFIG } from "@/lib/constants";
import { useQuizStore } from "@/stores/quiz-store";
import { getQuestionsForTopic } from "@/lib/mock-data";
import { Play, BookOpen, Clock, Target, Zap, Calendar, Timer } from "lucide-react";
import type { Subject, QuizMode } from "@/types";

const subjectColors: Record<string, { bg: string; text: string; borderColor: string }> = {
  "General Awareness": {
    bg: "bg-gradient-to-br from-indigo-500 to-purple-600",
    text: "text-indigo-600",
    borderColor: "rgb(99, 102, 241)",
  },
  "Quantitative Aptitude": {
    bg: "bg-gradient-to-br from-orange-500 to-red-600",
    text: "text-orange-600",
    borderColor: "rgb(249, 115, 22)",
  },
  "English Language": {
    bg: "bg-gradient-to-br from-pink-500 to-rose-600",
    text: "text-pink-600",
    borderColor: "rgb(236, 72, 153)",
  },
  "Reasoning Ability": {
    bg: "bg-gradient-to-br from-teal-500 to-cyan-600",
    text: "text-teal-600",
    borderColor: "rgb(20, 184, 166)",
  },
};

const modeIcons: Record<QuizMode, React.ReactNode> = {
  practice: <BookOpen className="h-4 w-4" />,
  test: <Target className="h-4 w-4" />,
  speed: <Zap className="h-4 w-4" />,
  daily: <Calendar className="h-4 w-4" />,
};

export default function PracticePage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { startQuiz } = useQuizStore();
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(
    (searchParams.get("subject") as Subject) || null
  );
  const [selectedTopic, setSelectedTopic] = useState<string | null>(
    searchParams.get("topic") || null
  );
  const [selectedMode, setSelectedMode] = useState<QuizMode>("practice");

  const handleStartQuiz = (subject: Subject, topicId: string, mode: QuizMode) => {
    const questions = getQuestionsForTopic(subject, topicId, 10);
    if (questions.length === 0) return;

    startQuiz("SSC CGL", subject, topicId, questions, mode);
    router.push("/quiz");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Practice Hub
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select a subject and topic to start practicing. Master each topic with interactive quizzes and track your progress.
          </p>
        </div>

        <Tabs defaultValue={selectedSubject || SUBJECTS_DATA[0].id} className="w-full">
          {/* Subject Tabs with Colors */}
          <TabsList className="grid w-full grid-cols-4 h-auto p-3 gap-3 bg-muted/50 rounded-xl mb-10">
            {SUBJECTS_DATA.map((subject) => {
              const colors = subjectColors[subject.name] || subjectColors["General Awareness"];
              const bgClass = colors.bg;
              return (
                <TabsTrigger
                  key={subject.id}
                  value={subject.id}
                  onClick={() => setSelectedSubject(subject.name)}
                  className={`data-[state=active]:text-white data-[state=active]:shadow-xl transition-all duration-300 hover:scale-105 py-4 px-6 rounded-lg font-semibold text-base ${bgClass}`}
                >
                  <span className="text-3xl mr-3">{subject.icon}</span>
                  <span>{subject.name.split(" ")[0]}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {SUBJECTS_DATA.map((subject) => {
            const colors = subjectColors[subject.name] || subjectColors["General Awareness"];
            return (
              <TabsContent key={subject.id} value={subject.id} className="mt-8">
                {/* Subject Header */}
                <div className={`${colors.bg} rounded-2xl p-10 mb-10 text-white shadow-2xl relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 blur-3xl"></div>
                  <div className="relative z-10">
                    <div className="flex items-start gap-6">
                      <div className="text-7xl bg-white/20 p-4 rounded-2xl backdrop-blur-sm">{subject.icon}</div>
                      <div className="flex-1">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">{subject.name}</h2>
                        <p className="text-white/95 text-lg md:text-xl leading-relaxed max-w-3xl">{subject.description}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quiz Mode Selection */}
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-8">
                    <div className={`p-3 rounded-xl ${colors.bg} bg-opacity-20`}>
                      <Zap className={`h-7 w-7 ${colors.text}`} />
                    </div>
                    <h3 className="text-3xl font-bold">Select Quiz Mode</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                    {Object.entries(QUIZ_MODE_CONFIG).map(([mode, config]) => {
                      const isSelected = selectedMode === mode;
                      return (
                        <button
                          key={mode}
                          onClick={() => setSelectedMode(mode as QuizMode)}
                          className={`h-auto py-6 px-5 flex flex-col items-center gap-3 transition-all duration-300 rounded-xl border-2 ${
                            isSelected
                              ? `${colors.bg} text-white shadow-2xl scale-105 border-transparent`
                              : `bg-card border-2 hover:border-2 hover:scale-105 hover:shadow-xl`
                          }`}
                          style={!isSelected ? { borderColor: colors.borderColor } : {}}
                        >
                          <div className={`text-4xl ${isSelected ? 'text-white' : colors.text} transition-colors duration-300`}>
                            {modeIcons[mode as QuizMode]}
                          </div>
                          <div className={`text-base font-bold ${isSelected ? 'text-white' : 'text-foreground'} transition-colors duration-300`}>
                            {config.name}
                          </div>
                          <div className={`text-xs text-center ${isSelected ? 'text-white/90' : 'text-muted-foreground'} transition-colors duration-300`}>
                            {config.description}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Topics Grid */}
                <div>
                  <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <BookOpen className={`h-6 w-6 ${colors.text}`} />
                    Topics
                  </h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {subject.topics.map((topic, index) => (
                      <Card
                        key={topic.id}
                        className="hover:shadow-2xl hover:scale-105 hover:border-2 transition-all duration-300 cursor-pointer group overflow-hidden relative"
                        style={{ borderColor: colors.borderColor }}
                      >
                        <div className={`absolute top-0 left-0 w-full h-1 ${colors.bg}`}></div>
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <CardTitle className="text-xl mb-1 group-hover:text-primary transition-colors duration-300">
                                {topic.name}
                              </CardTitle>
                              <CardDescription className="text-sm group-hover:text-foreground/80 transition-colors duration-300">
                                {topic.description}
                              </CardDescription>
                            </div>
                            <Badge
                              variant="outline"
                              className="group-hover:bg-primary group-hover:text-white transition-all duration-300"
                              style={{ borderColor: colors.borderColor }}
                            >
                              {topic.questionCount}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <Button
                            className={`w-full text-white hover:scale-105 transition-all duration-300 shadow-md ${colors.bg}`}
                            onClick={() => handleStartQuiz(subject.name, topic.id, selectedMode)}
                            size="lg"
                          >
                            <Play className="h-5 w-5 mr-2" />
                            Start Practice
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </section>
    </div>
  );
}
