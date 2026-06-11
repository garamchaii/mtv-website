import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";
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
  title: "Mother Teresa Vidyapeeth | Premium CBSE Co-Ed School",
  description:
    "Mother Teresa Vidyapeeth is a premier CBSE institution dedicated to academic excellence, character development, strong values, and holistic student growth.",
  openGraph: {
    title: "Mother Teresa Vidyapeeth | Shaping Future Leaders",
    description:
      "A nurturing environment committed to academic rigor, moral values, and modern innovation for future leaders.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="font-sans flex flex-col min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}