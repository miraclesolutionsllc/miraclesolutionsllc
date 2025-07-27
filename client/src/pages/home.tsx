import SEOHead from "@/components/seo-head";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import TechnologyStack from "@/components/sections/technology-stack";
import Testimonials from "@/components/sections/testimonials";

export default function Home() {
  return (
    <>
      <SEOHead
        title="Miracle Solutions LLC - Custom Software Development & Cloud Migration"
        description="Professional software development, cloud migration, and quality assurance services. Transform your business with enterprise-grade custom software solutions."
        keywords="custom software development, cloud migration, quality assurance, software testing, enterprise software, digital transformation"
      />
      <Navbar />
      <Hero />
      <Services />
      <TechnologyStack />
      <Testimonials />
      <Footer />
    </>
  );
}
