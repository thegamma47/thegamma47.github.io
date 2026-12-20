import type { Metadata } from "next";
import {
  Hanken_Grotesk,
  Inter,
  JetBrains_Mono,
  Source_Serif_4,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PROFILE } from "@/data/portfolio";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.name} — AI & Full-Stack Engineer`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.intro,
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  keywords: [
    "Abhay Rajpoot",
    "AI Engineer",
    "Full-Stack Developer",
    "RAG",
    "FastAPI",
    "Python",
    "MERN",
    "Gautam Buddha University",
    "DRDO Intern",
    "Portfolio",
  ],
  openGraph: {
    title: `${PROFILE.name} — AI & Full-Stack Engineer`,
    description: PROFILE.intro,
    url: PROFILE.domain,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — AI & Full-Stack Engineer`,
    description: PROFILE.intro,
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
      suppressHydrationWarning
      className={`${hanken.variable} ${inter.variable} ${jetbrains.variable} ${sourceSerif.variable} dark`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.remove('dark');}else{document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
