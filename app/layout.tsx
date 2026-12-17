import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.scss";

const person = {
  "@type": "Person",
  name: "Deepanshu Sharma",
  url: "https://www.linkedin.com/in/deepanshu-sharma-661572323/",
  email: "deepanshusharma040@gmail.com",
  telephone: "+91-9319276626",
  jobTitle: "GenAI Engineer and Full-Stack Developer",
  description: "Final-year B.Tech CSE student building generative AI products and full-stack web applications.",
  sameAs: [
    "https://www.linkedin.com/in/deepanshu-sharma-661572323/",
    "https://github.com/deepanshu855/",
    "https://leetcode.com/u/Deepanshu040/",
  ],
  knowsAbout: ["LLM integration", "RAG", "AI agents", "MERN", "Next.js", "TypeScript", "Docker", "Kubernetes", "AWS", "Figma"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "SRM University, Sonipat",
  },
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-siteportfolio.vercel.app";

export async function generateMetadata(): Promise<Metadata> {
  const title = "Deepanshu Sharma — GenAI Engineer & Full-Stack Developer";
  const description = "Explore Deepanshu’s generative AI and full-stack projects, from a prompt-to-React website builder to a chat app grounded in web sources.";
  const preview = {
    url: "/images/portfolio-preview.png?v=grand-line",
    width: 1897,
    height: 852,
    alt: "Deepanshu Sharma’s Grand Line portfolio, with Luffy’s straw hat on the headline and the Going Merry sailing between project islands.",
  };
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: "Deepanshu Sharma Portfolio",
    keywords: ["Deepanshu Sharma", "GenAI Engineer", "Generative AI", "Full Stack Developer", "Next.js", "MERN", "SRM University"],
    openGraph: {
      type: "profile",
      title,
      description,
      siteName: "Deepanshu Sharma",
      images: [preview],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [preview],
    },
    robots: { index: true, follow: true },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const profilePage = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfilePage", name: "Deepanshu Sharma — Portfolio", mainEntity: { "@id": `${siteUrl}/#person` } },
      { ...person, "@id": `${siteUrl}/#person`, hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "Bachelor of Technology", educationalLevel: "Undergraduate", recognizedBy: { "@type": "CollegeOrUniversity", name: "SRM University, Sonipat" }, description: "B.Tech in Computer Science and Engineering; CGPA 9.25/10" } },
    ],
  };

  return (
    <html lang="en" data-portfolio-theme="light">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage).replace(/</g, "\\u003c") }} />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
