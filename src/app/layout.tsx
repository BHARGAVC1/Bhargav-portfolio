import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import LoadingScreen from "@/components/LoadingScreen";
import { motion } from "framer-motion";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bhargav C | AI & Software Engineer",
  description: "AI & Software Engineer specializing in Generative AI, Cloud, DevOps, Computer Vision, NLP, and scalable full stack applications.",
  openGraph: {
    title: "Bhargav C | AI & Software Engineer",
    description: "AI & Software Engineer specializing in Generative AI, Cloud, DevOps, Computer Vision, NLP, and scalable full stack applications.",
    url: "https://bhargav.dev",
    siteName: "Bhargav C Portfolio",
    images: [{ url: "/favicon.png", width: 64, height: 64, alt: "Bhargav C Logo" }],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LoadingScreen />
        <ScrollProgressBar />
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.3 } }}
        >
          {children}
        </motion.main>
      </body>
    </html>
  );
}
