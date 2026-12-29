import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ErrorReporter from "@/components/ErrorReporter";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F3" },
    { media: "(prefers-color-scheme: dark)", color: "#030B18" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://civicvigilance.com"),
  title: "Civic Vigilance — The People's Voice",
  description:
    "A community-built civic platform to report street issues with proof and validate viral news into neutral, multi-source briefs. See it. Verify it. Amplify change.",
  keywords: [
    "civic vigilance",
    "community reporting",
    "news validator",
    "neutral news summary",
    "fact checking",
    "civic engagement",
    "local issues",
    "India civic tech",
  ],
  authors: [{ name: "Civic Vigilance Community" }],
  icons: {
    icon: "/brand/favicon.png",
    apple: "/brand/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Civic Vigilance",
    title: "Civic Vigilance — The People's Voice",
    description:
      "See it. Verify it. Amplify change. Report neighbourhood issues and read neutral, source-backed briefs behind viral news.",
    images: [
      {
        url: "/brand/og-image.png",
        width: 1254,
        height: 1254,
        alt: "Civic Vigilance — The People's Voice",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Civic Vigilance — The People's Voice",
    description:
      "Report street issues and validate viral news into calm, neutral briefs.",
    images: ["/brand/og-image.png"],
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('cv-theme');
    if (stored === 'dark') {
      document.documentElement.classList.add('dark');
    } else if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <ErrorReporter />
        {children}
      </body>
    </html>
  );
}
