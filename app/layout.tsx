import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Navbar from "../ui/Navbar";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Sharvari Salgaonkar — Software Engineer",
  description:
    "Portfolio of Sharvari Salgaonkar. Full-stack engineer specializing in ML/NLP, React, and distributed systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={geist.variable}>
      <body
        style={{
          margin: 0,
          padding: 0,
          background: "#0a0a0f",
          color: "#ffffff",
          fontFamily: "var(--font-sans), sans-serif",
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}