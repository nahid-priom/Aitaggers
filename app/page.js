// app/page.js

import Header from "../components/Header";
import HomePage from "../components/homepage";
import Footer from "../components/Footer";

// ISR: revalidate every hour
export const revalidate = 3600;

/* =========================
   SEO Metadata (AI Taggers)
   ========================= */
export const metadata = {
  title: "AITaggers | Human-Powered AI Annotation at Global Scale",
  description:
    "Buy expert data annotation services for vision, medical, and multilingual AI. GDPR & HIPAA compliant, human-in-the-loop QA, and 24/7 global delivery with 99% accuracy.",
  keywords: [
    "data annotation",
    "image annotation",
    "medical annotation",
    "multilingual labeling",
    "AI training data",
    "human in the loop",
    "data labeling services",
    "annotation company",
    "HIPAA compliant annotation",
    "GDPR compliant data"
  ],
  openGraph: {
    title: "AITaggers | Human-Powered AI Annotation",
    description:
      "Transparent pricing, 24-hour response, and 99% accuracy. Global team for image, medical, and multilingual annotation at scale.",
    url: "https://www.aitaggers.com",
    siteName: "AITaggers",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://www.aitaggers.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "AITaggers — Global AI Annotation Services"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AITaggers | Global AI Training Data",
    description:
      "Fast, accurate, secure annotation services for vision, medical, and multilingual AI. Get your custom quote today.",
    images: ["https://www.aitaggers.com/og-image.jpg"]
  },
  alternates: {
    canonical: "https://www.aitaggers.com/"
  }
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Header stays dark in both themes per your setup */}
      <Header />

      {/* Main landing sections (theme-aware) */}
      <HomePage />

      {/* Site-wide footer */}
      <Footer />

     
    </main>
  );
}
