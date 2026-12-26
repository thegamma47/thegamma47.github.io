import type { Metadata } from "next";
import { Familjen_Grotesk, Public_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PROFILE } from "@/data/portfolio";

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  variable: "--font-familjen",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-public",
  display: "swap",
});

const TITLE = `${PROFILE.name}, freelance full-stack and AI developer`;
const SHARE_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Abhay Rajpoot, full-stack and AI developer, beside a photo with a message hidden in it",
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.domain),
  title: { default: TITLE, template: `%s | ${PROFILE.name}` },
  description: PROFILE.description,
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  // The site is served from Vercel and GitHub Pages; this marks the Vercel copy as the main one.
  alternates: { canonical: "./" },
  openGraph: {
    siteName: PROFILE.name,
    type: "website",
    images: [SHARE_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE] },
};

const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.role,
  url: PROFILE.domain,
  sameAs: [PROFILE.github, PROFILE.linkedin],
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
      className={`${familjen.variable} ${publicSans.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-surface font-sans text-on-surface selection:bg-primary selection:text-on-primary">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 ">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
