import SEOHead from "@/components/seo-head";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { ExternalLink, Code, Cloud, Shield } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Enterprise Cloud Migration",
      description: "Successfully migrated a Fortune 500 company's legacy infrastructure to AWS, reducing operational costs by 40% and improving system reliability.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["AWS", "Docker", "Kubernetes", "Terraform"],
      category: "Cloud Migration",
      icon: Cloud,
      results: [
        "40% reduction in operational costs",
        "99.9% uptime achieved",
        "50% faster deployment cycles"
      ]
    },
    {
      title: "Custom ERP Solution",
      description: "Developed a comprehensive ERP system for manufacturing operations, integrating inventory, production, and financial management modules.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "Node.js", "PostgreSQL", "Redis"],
      category: "Custom Software",
      icon: Code,
      results: [
        "30% increase in operational efficiency",
        "Real-time inventory tracking",
        "Integrated financial reporting"
      ]
    },
    {
      title: "FinTech Security Audit",
      description: "Comprehensive security testing and vulnerability assessment for a financial technology platform handling sensitive customer data.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Penetration Testing", "OWASP", "Security Audit", "Compliance"],
      category: "Quality Assurance",
      icon: Shield,
      results: [
        "Zero critical vulnerabilities",
        "SOC 2 compliance achieved",
        "Enhanced data protection"
      ]
    },
    {
      title: "E-Commerce Platform",
      description: "Built a scalable e-commerce platform with advanced features including real-time inventory, payment processing, and analytics.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Next.js", "Stripe", "MongoDB", "AWS"],
      category: "Custom Software",
      icon: Code,
      results: [
        "500% increase in online sales",
        "Sub-second page load times",
        "99.99% payment success rate"
      ]
    },
    {
      title: "Healthcare Data Migration",
      description: "Migrated sensitive healthcare data to a HIPAA-compliant cloud infrastructure with enhanced security and backup systems.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Azure", "HIPAA Compliance", "Encryption", "Backup Systems"],
      category: "Cloud Migration",
      icon: Cloud,
      results: [
        "HIPAA compliance maintained",
        "Zero data loss during migration",
        "Automated backup systems"
      ]
    },
    {
      title: "Mobile Banking App Testing",
      description: "End-to-end testing of a mobile banking application including security testing, performance optimization, and user experience validation.",
      image: "https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Mobile Testing", "Security Testing", "Performance Testing", "UX Testing"],
      category: "Quality Assurance",
      icon: Shield,
      results: [
        "95% reduction in production bugs",
        "4.8/5 app store rating",
        "Bank-grade security validated"
      ]
    }
  ];

  const categories = ["All", "Custom Software", "Cloud Migration", "Quality Assurance"];

  return (
    <>
      <SEOHead
        title="Portfolio - Our Software Development Projects | Miracle Solutions LLC"
        description="Explore our portfolio of successful software development projects including custom ERP systems, cloud migrations, and quality assurance testing for enterprise clients."
        keywords="software development portfolio, custom software projects, cloud migration case studies, QA testing examples, enterprise software solutions"
      />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-tech-navy to-corporate-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto">
              Discover how we've helped businesses transform their operations through 
              innovative software solutions and strategic technology implementations.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              Real-world solutions that have delivered measurable business value for our clients.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <project.icon className="h-6 w-6 text-corporate-blue mr-2" />
                    <Badge variant="secondary" className="bg-corporate-blue/10 text-corporate-blue">
                      {project.category}
                    </Badge>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{project.title}</h3>
                  <p className="text-neutral-gray mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Key Results:</h4>
                    <ul className="space-y-2">
                      {project.results.map((result, resultIndex) => (
                        <li key={resultIndex} className="text-sm text-neutral-gray flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="text-corporate-blue border-corporate-blue hover:bg-corporate-blue hover:text-white"
                  >
                    View Case Study
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Success Metrics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Client Success Metrics
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              Measurable outcomes that demonstrate the impact of our solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { metric: "40%", description: "Average cost reduction through cloud migration" },
              { metric: "99.9%", description: "Average uptime for deployed systems" },
              { metric: "50%", description: "Faster deployment cycles achieved" },
              { metric: "95%", description: "Reduction in production bugs through QA" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 rounded-xl border hover:shadow-lg transition-shadow">
                <div className="text-4xl font-bold text-corporate-blue mb-4">{stat.metric}</div>
                <p className="text-neutral-gray">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-corporate-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Join our portfolio of successful clients and transform your business with 
            custom software solutions that deliver real results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-corporate-blue hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Start Your Project
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-corporate-blue px-8 py-4 text-lg font-semibold">
                Learn About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
