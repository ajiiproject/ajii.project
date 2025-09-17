import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProfileSection from "@/components/ProfileSection";
import PortfolioSection from "@/components/PortfolioSection";
import PricingSection from "@/components/PricingSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    // Update document title and meta description for SEO
    document.title = "AJI.PROJECT";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Professional graphic designer, photographer, and videographer from Tasikmalaya. Modern design, stunning photography, and engaging video content. Get a quote today!"
      );
    }

    // Add structured data for SEO
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Panji Jatmika",
      jobTitle: "Graphic Designer, Photographer & Videographer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Tasikmalaya",
        addressRegion: "West Java",
        addressCountry: "Indonesia",
      },
      offers: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Graphic Design Services",
            description:
              "Professional logo design, branding, and marketing materials",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Photography Services",
            description:
              "Professional photography for events, portraits, and commercial use",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Videography Services",
            description: "Professional video production and editing services",
          },
        },
      ],
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <HeroSection />
        <ProfileSection />
        <PortfolioSection />
        <PricingSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
