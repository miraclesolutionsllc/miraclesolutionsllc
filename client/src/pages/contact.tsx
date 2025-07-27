import SEOHead from "@/components/seo-head";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import ContactForm from "@/components/forms/contact-form";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";

export default function Contact() {
  return (
    <>
      <SEOHead
        title="Contact Miracle Solutions LLC - Get Your Free Software Consultation"
        description="Contact us for professional software development services. Get a free consultation for custom software, cloud migration, or quality assurance testing."
        keywords="contact miracle solutions, software development consultation, custom software quote, cloud migration inquiry, QA testing services"
      />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-tech-navy to-corporate-blue text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get Started Today
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto">
              Ready to transform your business with custom software solutions? 
              Let's discuss your project requirements and goals.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <ContactForm />

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Contact Information
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-corporate-blue rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                      <p className="text-neutral-gray">contact@miraclesolutions.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-accent-cyan rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                      <p className="text-neutral-gray">+1 (917) 859-4203</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                      <p className="text-neutral-gray">
                        108 Longview Ave, Ste 200<br />
                        Hackensack, NJ 07601
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-corporate-blue text-white p-6 rounded-xl">
                <Calendar className="h-8 w-8 mb-4" />
                <h4 className="text-xl font-bold mb-3">Ready to Start Your Project?</h4>
                <p className="mb-4">
                  Schedule a free consultation to discuss your software development needs 
                  and get a custom quote tailored to your requirements.
                </p>
                <Button className="bg-white text-corporate-blue px-6 py-3 font-semibold hover:bg-gray-100 transition-colors">
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-light-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
              Common questions about our services and process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                question: "What is your typical project timeline?",
                answer: "Project timelines vary based on scope and complexity. Simple applications typically take 2-3 months, while complex enterprise solutions may take 6-12 months. We provide detailed timelines during the consultation phase."
              },
              {
                question: "Do you provide ongoing support and maintenance?",
                answer: "Yes, we offer comprehensive post-launch support including bug fixes, updates, performance monitoring, and feature enhancements. We tailor support packages to meet your specific needs."
              },
              {
                question: "What technologies do you work with?",
                answer: "We work with modern technologies including React, Node.js, Python, AWS, Azure, Docker, and many others. We choose the best technology stack for each project based on requirements."
              },
              {
                question: "How do you ensure quality and security?",
                answer: "We follow industry best practices including comprehensive testing, code reviews, security audits, and compliance with relevant standards. Quality assurance is integrated throughout our development process."
              },
              {
                question: "Can you work with our existing team?",
                answer: "Absolutely! We can work as an extension of your team, provide consulting services, or handle complete project development. We adapt to your preferred collaboration model."
              },
              {
                question: "What about intellectual property rights?",
                answer: "All code and intellectual property developed for your project belongs to you. We sign comprehensive NDAs and ensure full rights transfer upon project completion."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-neutral-gray leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
