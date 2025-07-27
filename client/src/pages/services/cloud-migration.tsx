import SEOHead from "@/components/seo-head";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Cloud, Database, Shield, Zap, Settings, TrendingUp } from "lucide-react";

export default function CloudMigration() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Cost Optimization",
      description: "Reduce infrastructure costs by up to 40% with efficient cloud resource management."
    },
    {
      icon: Zap,
      title: "Enhanced Performance",
      description: "Improve application performance and user experience with cloud-native solutions."
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Advanced security measures and compliance with industry standards."
    },
    {
      icon: Settings,
      title: "Automated Operations",
      description: "DevOps automation and CI/CD pipelines for faster deployment cycles."
    }
  ];

  const platforms = [
    { Icon: Cloud, name: "Amazon Web Services", color: "text-orange-500" },
    { Icon: Database, name: "Microsoft Azure", color: "text-blue-600" },
    { Icon: Settings, name: "Google Cloud Platform", color: "text-blue-500" }
  ];

  return (
    <>
      <SEOHead
        title="Cloud Migration Services - AWS, Azure, GCP - Miracle Solutions LLC"
        description="Professional cloud migration services for AWS, Azure, and Google Cloud. Seamless migration with enhanced scalability, security, and cost optimization."
        keywords="cloud migration, AWS migration, Azure migration, Google Cloud migration, cloud infrastructure, DevOps, CI/CD pipelines"
      />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-tech-navy to-accent-cyan text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Cloud Migration Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto mb-8">
              Seamlessly migrate your infrastructure to the cloud with enhanced scalability, 
              security, and cost optimization. Expert migration services for AWS, Azure, and GCP.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-accent-cyan hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Start Migration
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Cloud Platforms */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Supported Cloud Platforms
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              We specialize in migrations to all major cloud platforms, ensuring you get 
              the best fit for your specific requirements and budget.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {platforms.map((platform, index) => (
              <div key={index} className="text-center p-8 rounded-xl border hover:shadow-lg transition-shadow">
                <platform.Icon className={`text-6xl ${platform.color} mb-6 mx-auto`} />
                <h3 className="text-xl font-semibold text-gray-900">{platform.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Benefits of Cloud Migration
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              Transform your business operations with the power of cloud computing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
                <benefit.icon className="h-12 w-12 text-accent-cyan mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-neutral-gray">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Migration Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Migration Process
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              A systematic approach to ensure smooth and successful cloud migration.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {[
              { title: "Assessment", description: "Evaluate current infrastructure and requirements" },
              { title: "Strategy", description: "Develop migration roadmap and timeline" },
              { title: "Preparation", description: "Set up cloud environment and security" },
              { title: "Migration", description: "Execute phased migration with minimal downtime" },
              { title: "Optimization", description: "Fine-tune performance and costs post-migration" }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-accent-cyan text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                  {index + 1}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-sm text-neutral-gray">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-accent-cyan text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Move to the Cloud?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Get a free cloud readiness assessment and migration strategy tailored to your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-accent-cyan hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Get Assessment
              </Button>
            </Link>
            <Link href="/portfolio">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-accent-cyan px-8 py-4 text-lg font-semibold">
                View Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
