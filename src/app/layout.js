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

export const metadata = {
  metadataBase: new URL("https://akshatwedsharshika.vercel.app/"),

  openGraph: {
    title: "Akshat & Harshika",
    description: "Join as they begin their forever.",
    url: "https://akshatwedsharshika.vercel.app/",
    siteName: "InviteArc",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Akshat & Harshika",
      },
    ],
    type: "website",
  },


  twitter: {
    card: "summary_large_image",
    title: "Akshat & Harshika",
    description: "Join as they begin their forever.",
    images: ["/og.jpg"],
  },

  other: {
    "og:image:secure_url": "https://akshatwedsharshika.vercel.app/og.jpg",
    "og:image:type": "image/jpg",
  },
};


export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};


export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preload"
          as="image"
          href="/assets/hero-poster.png"
          fetchPriority="high"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>

        {children}
      </body>
    </html>
  );
}