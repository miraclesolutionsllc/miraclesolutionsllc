import SEOHead from "@/components/seo-head";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Code, Database, Smartphone, Globe, Zap, Shield } from "lucide-react";

export default function CustomSoftware() {
  const features = [
    {
      icon: Globe,
      title: "Full-Stack Web Applications",
      description: "End-to-end web solutions using modern frameworks and technologies."
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android."
    },
    {
      icon: Database,
      title: "API Development & Integration",
      description: "RESTful APIs and third-party service integrations."
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "High-performance applications optimized for speed and scalability."
    },
    {
      icon: Shield,
      title: "Security Implementation",
      description: "Enterprise-grade security measures and best practices."
    },
    {
      icon: Code,
      title: "Legacy System Modernization",
      description: "Modernizing existing systems with new technologies and architectures."
    }
  ];

  return (
    <>
      <SEOHead
        title="Custom Software Development Services - Miracle Solutions LLC"
        description="Professional custom software development services. We build tailored web applications, mobile apps, and enterprise software solutions to meet your specific business needs."
        keywords="custom software development, web application development, mobile app development, enterprise software, API development, software modernization"
      />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-tech-navy to-corporate-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Custom Software Development
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto mb-8">
              Transform your business vision into powerful, scalable software solutions 
              tailored to your unique requirements and objectives.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-accent-cyan hover:bg-cyan-500 text-white px-8 py-4 text-lg font-semibold">
                Start Your Project
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Development Capabilities
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              From concept to deployment, we deliver comprehensive software solutions 
              that drive business growth and operational efficiency.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="p-6 rounded-xl border hover:shadow-lg transition-shadow">
                <feature.icon className="h-12 w-12 text-corporate-blue mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-neutral-gray">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Development Process
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              A proven methodology that ensures successful project delivery from start to finish.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery & Planning", description: "Understanding your requirements and defining project scope." },
              { step: "02", title: "Design & Architecture", description: "Creating scalable system architecture and user experience design." },
              { step: "03", title: "Development & Testing", description: "Agile development with continuous testing and quality assurance." },
              { step: "04", title: "Deployment & Support", description: "Seamless deployment and ongoing maintenance support." }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-corporate-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-neutral-gray">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-corporate-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Build Your Custom Solution?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Let's discuss your project requirements and create a software solution 
            that perfectly fits your business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-corporate-blue hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Get Started
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-corporate-blue px-8 py-4 text-lg font-semibold">
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
