import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hush - A Private Messaging Platform",
  description:
    "Hush is a private messaging platform that allows you to communicate securely and anonymously with your friends and family. With end-to-end encryption, your messages are safe from prying eyes. Join Hush today and experience the freedom of private communication.",
  twitter: {
    card: "summary_large_image",
    title: "Hush - A Private Messaging Platform",
    description:
      "Hush is a private messaging platform that allows you to communicate securely and anonymously with your friends and family. With end-to-end encryption, your messages are safe from prying eyes. Join Hush today and experience the freedom of private communication.",
    images: [
      {
        url: "",
        alt: "Hush - A Private Messaging Platform",
      },
    ],
  },
  authors: [
    {
      name: "Shuvo Sarker",
      url: "https://shuvosarker.vercel.app",
    },
  ],
  keywords: [
    "Hush",
    "Private Messaging",
    "Secure Communication",
    "Anonymous Messaging",
    "End-to-End Encryption",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="font-basic">
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
