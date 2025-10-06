// app/contact/metadata.js

const TITLE = "Contact Line Marking Australia | Free Quotes Sydney";
const DESCRIPTION =
  "Get in touch with Line Marking Australia for free quotes on residential, commercial and safety line marking in Sydney. Call 1800 861 411 or email us today.";
const CANONICAL = "https://linemarkingaustralia.com.au/contact";
const OG_IMAGE = "/og/contact.jpg"; // replace with actual 1200x630 image

export const metadata = {
  metadataBase: new URL("https://linemarkingaustralia.com.au"),
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "contact Line Marking Australia",
    "line marking Sydney quotes",
    "get in touch line marking",
    "line marking Sydney contact",
  ],
  alternates: {
    canonical: CANONICAL,
  },
  openGraph: {
    type: "website",
    url: CANONICAL,
    siteName: "Line Marking Australia",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Contact Line Marking Australia Sydney",
      },
    ],
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "Contact",
  authors: [{ name: "Line Marking Australia" }],
  applicationName: "Line Marking Australia",
};
