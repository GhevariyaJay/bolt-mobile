import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en">
        <ClerkProvider>
          <body className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>{children}</body>
          </ClerkProvider>    
      
    </html>
  );
}
