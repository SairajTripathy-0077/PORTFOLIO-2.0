import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import Shell from "@/components/Shell";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const caacupeOne = localFont({
  src: "./fonts/CaacupeOne-Regular.ttf",
  variable: "--font-capupe",
  display: "swap",
});

const betaniaPatmos = localFont({
  src: "./fonts/BetaniaPatmos-Regular.ttf",
  variable: "--font-betania",
  display: "swap",
});

const bebasNeue = localFont({
  src: "./fonts/BebasNeue-Regular.ttf",
  variable: "--font-bebas",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} — Full-stack & Indie Game Developer`, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  keywords: [
    "Sairaj Tripathy",
    "portfolio",
    "full-stack developer",
    "MERN",
    "Next.js",
    "Rust",
    "Generative AI",
    "Unity",
    "indie game developer",
    "NIT Rourkela",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true },
  verification: { google: "-3QcCJHu63WI3mx7MG6R9RF5krE4Tegc7R55zs8xP3I" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${caacupeOne.variable} ${betaniaPatmos.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
