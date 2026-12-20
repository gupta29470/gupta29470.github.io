import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Instrument_Serif, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gupta29470.github.io"),
  title: {
    default: "Aakash Gupta | Applied AI Engineer",
    template: "%s | Aakash Gupta",
  },
  description:
    "Applied AI engineer with five years of production engineering behind the models. LLM agents, retrieval, local inference and real-time voice, built to hold up in production.",
  keywords: [
    "applied AI engineer",
    "AI engineer",
    "retrieval augmented generation",
    "local inference",
    "code review agent",
    "real-time voice AI",
    "function calling",
    "agent runtime",
    "LoRA fine-tuning",
    "Python",
    "FastAPI",
    "Flutter",
  ],
  authors: [{ name: "Aakash Gupta" }],
  creator: "Aakash Gupta",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: "https://gupta29470.github.io",
    siteName: "Aakash Gupta",
    title: "Aakash Gupta | Applied AI Engineer",
    description:
      "LLM agents, retrieval, local inference and real-time voice, with five years of production engineering behind them.",
    images: [
      {
        url: "/og/home.png",
        width: 1200,
        height: 630,
        alt: "Aakash Gupta: I build LLM systems and measure whether they actually work.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@fosla98",
    title: "Aakash Gupta | Applied AI Engineer",
    description:
      "LLM agents, retrieval, local inference and real-time voice, with five years of production engineering behind them.",
    images: ["/og/home.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f7f3",
  colorScheme: "light",
};

// Read the stored theme before first paint. If this runs after paint, Specimen
// visitors see a frame of Dossier first.
const themeInit = `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t==="specimen"||t==="dossier"){document.documentElement.dataset.theme=t;}}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aakash Gupta",
  jobTitle: "Applied AI Engineer",
  email: "mailto:aa.1998.gupta@gmail.com",
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: [
    "https://github.com/gupta29470",
    "https://www.linkedin.com/in/aakash98gupta/",
    "https://x.com/fosla98",
  ],
  knowsAbout: [
    "Applied AI",
    "Retrieval Augmented Generation",
    "Local LLM inference",
    "Real-time voice agents",
    "Parameter-efficient fine-tuning",
    "Mobile engineering",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dossier"
      suppressHydrationWarning
      className={`${archivo.variable} ${sourceSerif.variable} ${plexMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="grain min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
