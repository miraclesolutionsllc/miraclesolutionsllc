import SEOHead from "@/components/seo-head";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Shield, Bug, Zap, Users, CheckCircle, AlertTriangle } from "lucide-react";

export default function QualityAssurance() {
  const services = [
    {
      icon: Bug,
      title: "Automated Testing",
      description: "Comprehensive automated testing frameworks for regression, unit, and integration testing."
    },
    {
      icon: Zap,
      title: "Performance Testing",
      description: "Load testing, stress testing, and performance optimization to ensure scalability."
    },
    {
      icon: Shield,
      title: "Security Testing",
      description: "Vulnerability assessment and penetration testing to identify security weaknesses."
    },
    {
      icon: Users,
      title: "User Acceptance Testing",
      description: "End-to-end testing from the user's perspective to ensure optimal user experience."
    },
    {
      icon: CheckCircle,
      title: "API Testing",
      description: "Comprehensive API testing including functional, performance, and security testing."
    },
    {
      icon: AlertTriangle,
      title: "Compatibility Testing",
      description: "Cross-browser, cross-platform, and device compatibility testing."
    }
  ];

  const benefits = [
    "Reduce bugs in production by up to 90%",
    "Faster time-to-market with automated testing",
    "Improved user satisfaction and retention",
    "Lower maintenance and support costs",
    "Enhanced security and compliance",
    "Scalable applications that perform under load"
  ];

  return (
    <>
      <SEOHead
        title="Quality Assurance & Software Testing Services - Miracle Solutions LLC"
        description="Professional QA and software testing services including automated testing, performance testing, security testing, and user acceptance testing."
        keywords="quality assurance, software testing, automated testing, performance testing, security testing, QA services, test automation"
      />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-tech-navy to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Quality Assurance & Testing
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto mb-8">
              Comprehensive testing strategies to ensure your software meets the highest 
              quality and performance standards before deployment.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Start Testing
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Testing Services
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              End-to-end quality assurance services covering all aspects of software testing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="p-6 rounded-xl border hover:shadow-lg transition-shadow">
                <service.icon className="h-12 w-12 text-green-600 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-neutral-gray">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Quality Assurance Matters
              </h2>
              <p className="text-xl text-neutral-gray mb-8">
                Professional QA testing is essential for delivering reliable, secure, and 
                high-performing software that users love and trust.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircle className="h-6 w-6 text-green-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Software testing team reviewing code quality" 
                className="rounded-xl shadow-lg w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-600/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testing Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our QA Process
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              A systematic approach to quality assurance that catches issues early and ensures robust software.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Test Planning", description: "Define testing strategy and create comprehensive test plans." },
              { step: "02", title: "Test Design", description: "Design test cases and automated testing frameworks." },
              { step: "03", title: "Test Execution", description: "Execute manual and automated tests across all environments." },
              { step: "04", title: "Reporting", description: "Detailed reporting and continuous improvement recommendations." }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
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
      <section className="py-20 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ensure Your Software Quality
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Don't let bugs and performance issues damage your reputation. 
            Get professional QA testing that ensures your software works flawlessly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Get QA Quote
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 text-lg font-semibold">
                View Test Cases
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
