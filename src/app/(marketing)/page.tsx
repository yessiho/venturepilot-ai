import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import Features from "@/components/landing/features";
import FeatureGrid from "@/components/landing/feature-grid";
import Workflow from "@/components/landing/how-it-works";
import Pricing from "@/components/landing/pricing";
import FAQ from "@/components/landing/faq";
import Footer from "@/components/landing/footer";

export default function MarketingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <FeatureGrid />
      <Workflow />
      <Pricing />
      <FAQ />
      <Footer />
    </>
  );
}