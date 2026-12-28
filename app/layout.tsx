import type { Metadata } from "next";
import { Hanken_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
});

const geist = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata: Metadata = {
  title: "SK Physics | Advanced Physics Academy",
  description:
    "SK Physics Academy by Er. SK Dwivedi. JEE, NEET, Foundation, Hostel and Library facilities at Beohari.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${hanken.variable} ${geist.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}