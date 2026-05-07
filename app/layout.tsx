import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Aryan Garg | Frontend-Focused Developer & Creative Engineer",
  description: "Frontend-focused developer with experience in React, JavaScript, and modern web technologies. Building interactive web applications and IoT-integrated projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} bg-[#0d0d0d]`}>
      <body className={`${plusJakartaSans.className} antialiased text-white selection:bg-[#ff6b35] selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
