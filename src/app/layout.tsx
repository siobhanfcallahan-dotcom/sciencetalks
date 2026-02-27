import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ScienceTalks — Evidence-Based Health & Wellness Research",
  description:
    "Ask any health or wellness question and get evidence-based answers from peer-reviewed research. We evaluate claims using meta-analyses, systematic reviews, and clinical studies.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
