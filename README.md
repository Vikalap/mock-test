# 🎯 SSC Exam Prep - Gamified Learning Platform

A modern, gamified competitive exam preparation platform specifically designed for **SSC (Staff Selection Commission) exam preparation** in India. This platform combines traditional MCQ practice with modern gamification elements to make exam preparation engaging and motivating.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=flat-square&logo=tailwind-css)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Key Features Explained](#key-features-explained)
- [Pages & Routes](#pages--routes)

## 🎯 Overview

SSC Exam Prep is a comprehensive exam preparation platform that combines learning with gamification. Users can:

- Take practice tests across 4 main subjects (General Awareness, Quantitative Aptitude, English Language, Reasoning Ability)
- Practice with topic-based questions
- Track performance with detailed analytics
- Earn XP and level up through the gamification system
- Unlock badges and achievements
- Maintain daily streaks
- Compete on leaderboards

## ✨ Features

### Core Exam Features

- **📚 Multiple Exam Types**: SSC CGL, SSC CHSL, SSC MTS, SSC CPO
- **📖 Subject-wise Practice**: 4 main subjects with multiple topics each
- **🎯 Topic-based Practice**: Granular topic selection within each subject
- **⏱️ Real-time Timer**: Countdown timer for exam mode
- **📊 Detailed Results**: Comprehensive score breakdown with answer review
- **💡 Answer Explanations**: Detailed explanations for each question
- **📱 Responsive Design**: Fully responsive across all devices

### Quiz Modes

- **Practice Mode**: Learn with instant feedback
- **Test Mode**: Simulated exam conditions
- **Speed Challenge**: Time-based practice
- **Daily Challenge**: Daily practice goals

### Gamification System

- **🏆 XP System**: Earn experience points based on performance
  - 10 XP per correct answer
  - 50 XP for quiz completion
  - 100 XP bonus for perfect scores
  - Fast answer bonuses (2-10 XP based on speed)
- **📈 Leveling System**: Progress through 20 levels (Beginner to Grand Master)
- **🎖️ Badge System**: Unlock badges with different rarities
  - **Streak Badges**: 7, 30, 100 day streaks
  - **Performance Badges**: Perfect scores, speed achievements
  - **Volume Badges**: 100, 1000, 10000 questions
  - **Mastery Badges**: 90%+ accuracy in subjects
  - **Level Badges**: Reaching levels 10, 25, 50
- **🔥 Streak Tracking**: Maintain daily streaks by practicing consistently
- **⚡ Fast Answer Rewards**: Bonus XP for quick answers
  - 0-5 seconds: 10 XP + "Lightning Fast ⚡" badge
  - 5-10 seconds: 5 XP + "Quick Thinker 🚀" badge
  - 10-20 seconds: 2 XP + "Steady Solver ✓" badge

### Progress Tracking

- Subject-wise completion percentage
- Topic-level accuracy tracking
- Overall accuracy calculation
- Daily activity logs
- Weak area identification (topics with <70% accuracy)
- Visual progress indicators

### User Features

- User profiles with avatar support
- Bookmark system for difficult questions
- Personal dashboard with statistics
- Achievement gallery (badges earned)
- Streak tracking (current and longest streak)
- Leaderboard rankings

## 🛠️ Tech Stack

### Core Framework
- **Next.js 16.0.3**: React framework with App Router
- **React 19.2.0**: Latest React version
- **TypeScript 5.0**: Type-safe development

### Styling & UI Components
- **Tailwind CSS 4**: Utility-first CSS framework
- **Radix UI**: Accessible component primitives
- **Lucide React**: Beautiful icon library
- **Class Variance Authority**: Component variant management
- **Tailwind Merge**: Intelligent Tailwind class merging

### State Management & Forms
- **Zustand**: Lightweight state management with persistence
- **React Hook Form**: Form state management

### Additional Libraries
- **Sonner**: Toast notifications
- **Recharts**: Charts and data visualization
- **Canvas Confetti**: Celebration animations
- **date-fns**: Date utilities

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd mock-test
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
mock-test/
├── app/                      # Next.js App Router pages
│   ├── components/
│   │   ├── layout/          # Layout components (Navbar)
│   │   ├── quiz/            # Quiz-related components
│   │   │   ├── question-card.tsx
│   │   │   ├── quiz-interface.tsx
│   │   │   ├── quiz-results.tsx
│   │   │   └── quiz-timer.tsx
│   │   └── ui/              # Reusable UI components
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── progress.tsx
│   │       └── ...
│   ├── dashboard/           # User dashboard
│   ├── practice/            # Practice hub
│   ├── quiz/                # Quiz pages
│   │   ├── page.tsx
│   │   └── results/
│   │       └── page.tsx
│   ├── leaderboard/         # Leaderboard page
│   ├── profile/             # User profile page
│   ├── login/               # Login page
│   ├── register/            # Registration page
│   ├── settings/            # Settings page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/              # Shared components
├── lib/                     # Utility functions and data
│   ├── constants.ts        # Constants and configuration
│   ├── mock-data.ts        # Mock data generators
│   └── utils.ts            # Utility functions
├── stores/                  # Zustand state management
│   ├── user-store.ts        # User state management
│   ├── quiz-store.ts        # Quiz session state
│   └── progress-store.ts    # Progress tracking state
├── types/                   # TypeScript type definitions
│   └── index.ts
├── package.json
├── tsconfig.json
└── next.config.ts
```

## 🎮 Key Features Explained

### Leveling System

The leveling system uses an exponential formula: `XP = 100 * level^1.5`

- Users earn XP based on:
  - Quiz score percentage
  - Number of questions
  - Time bonus for finishing faster
- Level up notifications appear when users reach new levels
- Progress bars show XP progress to the next level

### Badge System

Badges are unlocked based on various achievements:

- **Common**: First quiz completion, basic milestones
- **Rare**: Perfect scores, speed runs, 7-day streaks
- **Epic**: Multiple quiz completions, category expertise, 30-day streaks
- **Legendary**: Reaching high levels (10, 25, 50), 100-day streaks, 10,000 questions

### Quiz History

All quiz attempts are saved to localStorage and include:

- Category and score
- Correct answers vs total questions
- Time spent
- Completion timestamp
- Used for statistics, streaks, and achievements

## 📄 Pages & Routes

- **`/`** - Home page with hero section and exam categories
- **`/login`** - User login page
- **`/register`** - User registration page
- **`/dashboard`** - User dashboard with statistics and recent quizzes
- **`/profile`** - User profile with badges and achievements
- **`/practice`** - Practice hub with subject and topic selection
- **`/quiz`** - Take a quiz/exam
- **`/quiz/results`** - View quiz results
- **`/leaderboard`** - View rankings and compete with others
- **`/settings`** - User settings and preferences

## 🗄️ Data Storage

Currently, the platform uses **localStorage** for data persistence:

- User authentication (mock system)
- Quiz history
- User XP and badges
- User preferences

**Note**: For production use, consider migrating to:
- Database (PostgreSQL, MongoDB, etc.)
- Backend API for data persistence
- Proper authentication system (NextAuth.js, Auth0, etc.)

## 🎨 Customization

### Adding New Quiz Categories

1. Open `lib/constants.ts`
2. Add a new category object to the `EXAM_CATEGORIES` array
3. Follow the `ExamCategory` interface structure

### Modifying XP System

Edit `lib/utils.ts`:

- Change XP formula in `getXpForLevel()`
- Adjust XP calculation in `calculateQuizXp()`
- Modify badge requirements in `lib/constants.ts`

### Styling

The app uses Tailwind CSS. Customize:

- Colors: Edit `app/globals.css` or use Tailwind config
- Components: Modify UI components in `components/ui/`
- Themes: Add theme support in layout providers

## 🚢 Deployment

### Deploy to Vercel

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub/GitLab/Bitbucket
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js and configure the build
4. Deploy!

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Radix UI](https://www.radix-ui.com/)
- Icons from [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Built with ❤️ using Next.js 16 & React 19**

For questions, issues, or suggestions, please open an issue on GitHub or contact the development team.
