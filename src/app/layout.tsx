import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alphaprobs.com/"),
  title: {
    default: "AlphaPRO Business Solutions",
    template: "%s | AlphaPRO Business Solutions",
  },
  description:
    "AlphaPRO Business Solutions — transforming enterprises with tailored business technology solutions across healthcare, construction, education, hospitality and more.",
  keywords: [
    "Business Solutions",
    "Technology Consulting",
    "Enterprise Automation",
    "Healthcare Tech",
    "Construction Tech",
    "Hospitality Software",
    "Digital Transformation",
  ],
  openGraph: {
    title: "AlphaPRO Business Solutions",
    description:
      "Helping industries scale through innovative business technology solutions.",
    url: "/", // this will resolve to https://alphaprobs.com/ automatically
    images: "/og-image.png", // resolves automatically
  },
  twitter: {
    card: "summary_large_image",
    title: "AlphaPRO Business Solutions",
    description:
      "Transforming enterprises with tailored business technology solutions.",
    images: "/og-image.png",
  },
};


export const viewport: Viewport = {
  themeColor: "#ffffff",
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
    >
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
