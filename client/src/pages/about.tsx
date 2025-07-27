import SEOHead from "@/components/seo-head";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Users, Award, Clock, Target } from "lucide-react";

export default function About() {
  const stats = [
    { value: "50+", label: "Projects Completed", icon: Target },
    { value: "15+", label: "Team Members", icon: Users },
    { value: "98%", label: "Client Satisfaction", icon: Award },
    { value: "5+", label: "Years Experience", icon: Clock },
  ];

  const values = [
    {
      title: "Innovation",
      description: "We stay at the forefront of technology trends to deliver cutting-edge solutions."
    },
    {
      title: "Quality",
      description: "Every line of code is crafted with attention to detail and best practices."
    },
    {
      title: "Partnership",
      description: "We work closely with clients as strategic partners, not just vendors."
    },
    {
      title: "Transparency",
      description: "Clear communication and honest reporting throughout every project."
    }
  ];

  return (
    <>
      <SEOHead
        title="About Miracle Solutions LLC - Professional Software Development Team"
        description="Learn about Miracle Solutions LLC, our experienced software development team, company values, and partnership with Miracle Automation. 50+ projects completed with 98% client satisfaction."
        keywords="about miracle solutions, software development team, company history, values, miracle automation partnership"
      />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-tech-navy to-corporate-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About Miracle Solutions LLC
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto">
              Transforming businesses through innovative software solutions and 
              strategic technology partnerships since 2019.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-xl text-neutral-gray mb-6 leading-relaxed">
                Founded with a mission to deliver exceptional software solutions, Miracle Solutions LLC 
                combines technical expertise with business acumen to drive digital transformation 
                for organizations of all sizes.
              </p>
              <p className="text-lg text-neutral-gray mb-8 leading-relaxed">
                Our team of experienced developers, architects, and quality assurance specialists 
                work collaboratively to ensure every project exceeds expectations and delivers 
                measurable business value. We believe in building long-term partnerships with our 
                clients, understanding their unique challenges, and crafting solutions that grow with their business.
              </p>
              
              <div className="bg-light-bg p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Subsidiary with Miracle Automation
                </h3>
                <p className="text-neutral-gray">
                  Through our Subsidiary Miracle Automation, we provide comprehensive 
                  automation and integration services with hardware and industrial automation, creating end-to-end digital solutions for 
                  complex business environments.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Professional software development team collaborating" 
                className="rounded-xl shadow-lg w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-corporate-blue/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Track Record
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              Numbers that speak to our commitment to excellence and client success.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-white p-8 rounded-xl shadow-lg">
                <stat.icon className="h-12 w-12 text-corporate-blue mx-auto mb-4" />
                <div className="text-3xl font-bold text-corporate-blue mb-2">{stat.value}</div>
                <div className="text-neutral-gray">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              The principles that guide our work and define our commitment to excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="p-8 rounded-xl border hover:shadow-lg transition-shadow">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-neutral-gray leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Expertise
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              A diverse team of technology professionals with deep expertise across 
              multiple domains and platforms.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Software Engineers",
                description: "Full-stack developers with expertise in modern frameworks and cloud technologies."
              },
              {
                title: "Solution Architects",
                description: "Senior architects who design scalable, secure, and maintainable system architectures."
              },
              {
                title: "QA Specialists",
                description: "Quality assurance experts ensuring robust testing and quality delivery."
              }
            ].map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{role.title}</h3>
                <p className="text-neutral-gray">{role.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-corporate-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Work with Us?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Let's discuss how we can help transform your business with innovative software solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-corporate-blue hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Contact Us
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
