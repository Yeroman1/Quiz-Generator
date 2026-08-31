import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "MCQ Quiz Generator",
  description: "AI-powered multiple choice quiz generator",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}