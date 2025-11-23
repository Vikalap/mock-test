import type { Question, Subject, Topic } from "@/types";
import { SUBJECTS_DATA } from "./constants";
import { generateId } from "./utils";

// Generate mock questions for a subject and topic
export function generateMockQuestions(
  subject: Subject,
  topic: string,
  count: number = 10
): Question[] {
  const questions: Question[] = [];
  
  // Base question templates by subject
  const questionTemplates: Record<Subject, Record<string, string[]>> = {
    "General Awareness": {
      "current-affairs": [
        "Who is the current Prime Minister of India?",
        "Which country won the 2023 Cricket World Cup?",
        "What is the capital of Telangana?",
        "Who wrote the book 'Wings of Fire'?",
        "Which river is known as the 'Ganga of the South'?",
      ],
      "history": [
        "When did India gain independence?",
        "Who was the first Prime Minister of India?",
        "The Battle of Plassey was fought in which year?",
        "Who built the Taj Mahal?",
        "The Quit India Movement started in which year?",
      ],
      "geography": [
        "Which is the highest mountain peak in India?",
        "Which state has the longest coastline in India?",
        "The Tropic of Cancer passes through how many Indian states?",
        "Which is the largest state in India by area?",
        "Which river is known as the 'Sorrow of Bengal'?",
      ],
      "polity": [
        "How many articles are there in the Indian Constitution?",
        "Who is the head of the state in India?",
        "The Rajya Sabha has how many members?",
        "Which article deals with the Right to Education?",
        "Who appoints the Chief Justice of India?",
      ],
      "economy": [
        "What is the full form of GDP?",
        "Which is the largest bank in India?",
        "What is the repo rate?",
        "Which organization regulates banks in India?",
        "What is the currency of India?",
      ],
      "science-tech": [
        "What is the chemical symbol for Gold?",
        "Which planet is known as the Red Planet?",
        "What is the speed of light?",
        "Who invented the telephone?",
        "What is the atomic number of Carbon?",
      ],
    },
    "Quantitative Aptitude": {
      "number-system": [
        "What is the square root of 144?",
        "What is 15% of 200?",
        "What is the LCM of 12 and 18?",
        "What is the HCF of 24 and 36?",
        "What is 2^5?",
      ],
      "algebra": [
        "If x + 5 = 10, what is x?",
        "Solve: 2x - 3 = 7",
        "What is (a + b)^2?",
        "If x^2 = 16, what is x?",
        "What is the value of 3x when x = 4?",
      ],
      "geometry": [
        "What is the area of a circle with radius 7?",
        "What is the perimeter of a square with side 5?",
        "What is the area of a rectangle with length 8 and width 6?",
        "What is the volume of a cube with side 3?",
        "What is the area of a triangle with base 10 and height 5?",
      ],
      "data-interpretation": [
        "If a bar chart shows 5 items with values 10, 20, 30, 40, 50, what is the average?",
        "In a pie chart, if one sector is 25%, what is its angle?",
        "If sales increased from 100 to 150, what is the percentage increase?",
        "What is the mode of: 2, 3, 3, 4, 5?",
        "What is the median of: 1, 2, 3, 4, 5?",
      ],
      "arithmetic": [
        "What is 25% of 80?",
        "If A:B = 2:3 and B:C = 4:5, what is A:C?",
        "What is the average of 10, 20, 30?",
        "If a train travels 120 km in 2 hours, what is its speed?",
        "What is the simple interest on Rs. 1000 at 5% for 2 years?",
      ],
    },
    "English Language": {
      "grammar": [
        "Choose the correct form: He ___ to the store yesterday.",
        "Which sentence is grammatically correct?",
        "Identify the error: 'The team are playing well.'",
        "What is the past tense of 'go'?",
        "Choose the correct article: ___ apple a day keeps the doctor away.",
      ],
      "vocabulary": [
        "What is the meaning of 'Benevolent'?",
        "What is a synonym for 'Happy'?",
        "What is the antonym of 'Brave'?",
        "What does 'Ephemeral' mean?",
        "What is a synonym for 'Beautiful'?",
      ],
      "comprehension": [
        "According to the passage, what is the main idea?",
        "What can be inferred from the text?",
        "What is the author's tone?",
        "What is the purpose of the passage?",
        "Which statement is supported by the passage?",
      ],
      "sentence-correction": [
        "Correct: 'I have went to the market.'",
        "Correct: 'Neither of the boys are present.'",
        "Correct: 'The data is incorrect.'",
        "Correct: 'Each of the students have a book.'",
        "Correct: 'The news are good.'",
      ],
      "synonyms-antonyms": [
        "What is a synonym for 'Fast'?",
        "What is an antonym for 'Light'?",
        "What is a synonym for 'Big'?",
        "What is an antonym for 'Hot'?",
        "What is a synonym for 'Smart'?",
      ],
    },
    "Reasoning Ability": {
      "logical-reasoning": [
        "If all roses are flowers and some flowers are red, then:",
        "Complete the series: 2, 4, 8, 16, ?",
        "If A > B and B > C, then:",
        "What comes next: 1, 4, 9, 16, ?",
        "If Monday is the first day, what is the 7th day?",
      ],
      "analytical-reasoning": [
        "If 5 people can complete a work in 10 days, how many days will 10 people take?",
        "A is taller than B, B is taller than C. Who is the tallest?",
        "If the pattern is AB, CD, EF, what comes next?",
        "In a code, CAT is written as DBU, how is DOG written?",
        "What is the missing number: 2, 6, 12, 20, ?",
      ],
      "verbal-reasoning": [
        "If 'Book' is to 'Library', then 'Student' is to:",
        "If 'Doctor' is to 'Hospital', then 'Teacher' is to:",
        "Complete: 'Pen' is to 'Write' as 'Knife' is to:",
        "If 'Day' is to 'Night', then 'Light' is to:",
        "What is the relationship: 'Tree' is to 'Forest' as 'Star' is to:",
      ],
      "non-verbal-reasoning": [
        "Which shape comes next in the pattern?",
        "What is the mirror image of the given shape?",
        "Which figure is different from the others?",
        "Complete the pattern: Circle, Square, Triangle, ?",
        "What is the next figure in the sequence?",
      ],
      "coding-decoding": [
        "If CAT is coded as 3120, how is DOG coded?",
        "In a code, A=1, B=2, C=3, what is the code for 'ABC'?",
        "If 'MOTHER' is coded as 'NPVIFS', how is 'FATHER' coded?",
        "What is the code for 'INDIA' if A=1, B=2, etc.?",
        "If 'APPLE' is coded as 'BQQMF', how is 'ORANGE' coded?",
      ],
    },
  };
  
  const templates = questionTemplates[subject]?.[topic] || [];
  const options = [
    ["Option A", "Option B", "Option C", "Option D"],
    ["True", "False", "Maybe", "Cannot say"],
    ["10", "20", "30", "40"],
    ["First", "Second", "Third", "Fourth"],
  ];
  
  for (let i = 0; i < count; i++) {
    const templateIndex = i % templates.length;
    const questionText = templates[templateIndex] || `Sample question ${i + 1} for ${subject} - ${topic}`;
    const correctAnswer = Math.floor(Math.random() * 4);
    const questionOptions = options[Math.floor(Math.random() * options.length)].map(
      (opt, idx) => `${opt} ${idx === correctAnswer ? "(Correct)" : ""}`
    );
    
    questions.push({
      id: generateId(),
      question: questionText,
      options: questionOptions,
      correctAnswer,
      explanation: `This is the explanation for question ${i + 1}. The correct answer is option ${String.fromCharCode(65 + correctAnswer)}.`,
      topic,
      difficulty: i % 3 === 0 ? "easy" : i % 3 === 1 ? "medium" : "hard",
      timeLimit: 30 + Math.floor(Math.random() * 60), // 30-90 seconds
    });
  }
  
  return questions;
}

// Get questions for a specific subject and topic
export function getQuestionsForTopic(
  subject: Subject,
  topicId: string,
  count: number = 10
): Question[] {
  const subjectData = SUBJECTS_DATA.find((s) => s.name === subject);
  const topic = subjectData?.topics.find((t) => t.id === topicId);
  
  if (!topic) {
    return [];
  }
  
  return generateMockQuestions(subject, topicId, Math.min(count, topic.questionCount));
}

// Generate mock leaderboard data
export function generateMockLeaderboard(count: number = 50) {
  const entries = [];
  for (let i = 0; i < count; i++) {
    entries.push({
      userId: `user-${i + 1}`,
      username: `User${i + 1}`,
      avatar: undefined,
      level: Math.floor(Math.random() * 20) + 1,
      totalXP: Math.floor(Math.random() * 50000) + 1000,
      overallAccuracy: Math.floor(Math.random() * 40) + 60,
      questionsCompleted: Math.floor(Math.random() * 5000) + 100,
      rank: i + 1,
    });
  }
  return entries;
}

