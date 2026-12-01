import type { Metadata } from "next";
import { Phudu, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

// Display font for big headings and numbers (variable: all weights 300-900)
const phudu = Phudu({
  variable: "--font-phudu",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tarikul Islam · UI/UX & Product Designer",
  description:
    "UI/UX & Product Designer with 2+ years of experience designing digital products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${phudu.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
