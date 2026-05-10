import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "SM Zahar | Solutions Engineer",
  description: "Professional portfolio of SM Zahar, a dedicated Solutions Engineer specializing in Workflow Automation and Integrations.",
  openGraph: {
    title: "SM Zahar | Solutions Engineer",
    description: "Architecting Seamless Digital Experiences. Specialized in BPMN, n8n, and IAM integrations.",
    url: "https://smzahar.com",
    siteName: "SM Zahar Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SM Zahar | Solutions Engineer",
    description: "Architecting Seamless Digital Experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
