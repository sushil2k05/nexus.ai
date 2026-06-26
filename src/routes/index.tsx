import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatedBackground } from "@/components/landing/AnimatedBackground";
import { GlowCursor } from "@/components/landing/GlowCursor";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { WorkflowPlayground } from "@/components/landing/WorkflowPlayground";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import { CommandCenter } from "@/components/landing/CommandCenter";
import { Pricing } from "@/components/landing/pricing/Pricing";
import { Integrations } from "@/components/landing/Integrations";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { useScrollReveal } from "@/components/landing/hooks/useScrollReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexus — The OS for enterprise AI automation" },
      {
        name: "description",
        content:
          "Nexus turns scattered models, APIs, and data into composable workflows that run in production — observable, governed, and built for scale.",
      },
      { property: "og:title", content: "Nexus — The OS for enterprise AI automation" },
      {
        property: "og:description",
        content:
          "Compose, deploy, and observe AI workflows at enterprise scale. SOC 2, 99.99% uptime, 35 regions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Nexus — The OS for enterprise AI automation" },
      {
        name: "twitter:description",
        content:
          "Compose, deploy, and observe AI workflows at enterprise scale.",
      },
      { name: "theme-color", content: "#050816" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Nexus",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          offers: { "@type": "Offer", price: "29", priceCurrency: "USD" },
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "412" },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  useScrollReveal();
  // Bento <-> Accordion state persistence: which card the user last engaged with.
  const [activeFeature, setActiveFeature] = useState<string | null>("agents");

  return (
    <>
      <AnimatedBackground />
      <GlowCursor />
      <Navbar />
      <main id="main" className="relative">
        <Hero />
        <WorkflowPlayground />
        <FeatureGrid active={activeFeature} onActiveChange={setActiveFeature} />
        <CommandCenter />
        <Pricing />
        <Integrations />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
