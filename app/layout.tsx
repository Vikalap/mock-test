import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Toaster } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: "SSC Exam Prep - Gamified Learning Platform",
  description: "Prepare for SSC exams with interactive practice tests, track progress, earn XP, and compete on leaderboards",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
