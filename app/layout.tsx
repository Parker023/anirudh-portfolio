import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anirudh-portfolio-henna.vercel.app"),
  title: "Shanmukha Anirudh — Backend Engineer",
  description: "Backend software engineer building dependable distributed systems, high-performance services, and thoughtful AI products.",
  openGraph: {
    title: "Shanmukha Anirudh — Backend Engineer",
    description: "Backend engineer focused on distributed systems, architecture, and performance.",
    url: "https://anirudh-portfolio-henna.vercel.app/",
    siteName: "Anirudh Portfolio",
    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
  <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
         <Navbar />  
        {children}
      </body>
    </html>
  );
}
