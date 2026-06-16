import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DeployIITP - Professor A.K. Thakur",
  description: "Academic profile and publications for Professor A.K. Thakur, IIT Patna",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} flex min-h-screen flex-col bg-surface text-brand`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Prof. A. K. Thakur",
              "jobTitle": "Professor of Physics",
              "worksFor": {
                "@type": "EducationalOrganization",
                "name": "Indian Institute of Technology Patna"
              },
              "alumniOf": {
                "@type": "EducationalOrganization",
                "name": "National University of Singapore"
              },
              "knowsAbout": [
                "Condensed Matter Physics",
                "Solid State Ionics",
                "Battery Management Systems",
                "Renewable Energy"
              ]
            })
          }}
        />
        <NavBar />
        <div className="flex-grow pt-16">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
