import type { Metadata } from "next";
import { Inter, Space_Grotesk, Dancing_Script } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { CustomCursor } from "@/components/custom-cursor";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sudhanshu Sonkar | DevOps & Cloud Engineer | 3D Storytelling Portfolio",
  description: "Portfolio of Sudhanshu Sonkar - DevOps Engineer, Cloud Architect, AI Automation Engineer.",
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
      className={`${inter.variable} ${spaceGrotesk.variable} ${dancingScript.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col font-sans bg-[#070607] text-[#f4f4f5] overflow-x-hidden">
        <SmoothScrollProvider>
          <CustomCursor />
          <Navbar />
          <main className="flex-grow bg-transparent">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
