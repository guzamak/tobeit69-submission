import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Pirata_One } from "next/font/google";
import "@/app/fonts/js-chusri/styles.css";
import "@/app/fonts/kmitl-2020/styles.css";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tobeit69 Hackathon",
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-chart-1 overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
