import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hello from Kavinda | Developer | Designer",
  description:
    "High level experience in web application development and producing designs.",
  openGraph: {
    type: "website",
    url: "https://kavinda.vercel.app/",
    title: "Hello from Kavinda | Designer | Developer",
    description:
      "High level experience in web application development and producing designs.",
    images: [
      {
        url: "https://kavinda.vercel.app/assets/img/logo.jpg",
        width: 1200,
        height: 630,
        alt: "Kavinda logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hello from Kavinda | Designer | Developer",
    description:
      "High level experience in web application development and producing designs.",
    images: ["https://kavinda.vercel.app/assets/img/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://unicons.iconscout.com/release/v4.0.0/css/line.css" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css" />
        <link href='https://unpkg.com/boxicons@2.1.1/css/boxicons.min.css' rel='stylesheet' />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
