import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PawSnap - Random Pet Image Generator",
  description: "Generate adorable dog and cat images with custom captions instantly. Perfect for social media, presentations, or just for fun!",
  keywords: "pet generator, dog images, cat images, random pets, image generator, social media",
  authors: [{ name: "PawSnap Team" }],
  openGraph: {
    title: "PawSnap - Random Pet Image Generator",
    description: "Generate adorable dog and cat images with custom captions instantly",
    type: "website",
    url: "https://pawsnap.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "PawSnap - Random Pet Image Generator",
    description: "Generate adorable dog and cat images with custom captions instantly",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
