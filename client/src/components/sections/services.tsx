import { Button } from "@/components/ui/button";
import { Code, Cloud, Shield, Check } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description:
        "Tailored software solutions built from the ground up to meet your specific business needs and technical requirements.",
      features: [
        "Full-stack web applications",
        "Mobile app development",
        "API development & integration",
        "Database design & optimization",
      ],
      color: "bg-corporate-blue",
      link: "/services/custom-software",
    },
    {
      icon: Cloud,
      title: "Cloud Migration Services",
      description:
        "Seamless migration to cloud infrastructure with enhanced scalability, security, and cost optimization.",
      features: [
        "AWS, Azure, GCP migration",
        "Infrastructure as Code",
        "DevOps & CI/CD pipelines",
        "Cloud security implementation",
      ],
      color: "bg-accent-cyan",
      link: "/services/cloud-migration",
    },
    {
      icon: Shield,
      title: "Quality Assurance & Testing",
      description:
        "Comprehensive testing strategies to ensure your software meets the highest quality and performance standards.",
      features: [
        "Automated testing frameworks",
        "Performance & load testing",
        "Security vulnerability testing",
        "User acceptance testing",
      ],
      color: "bg-green-500",
      link: "/services/quality-assurance",
    },
  ];

  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Core Services
          </h2>
          <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
            Comprehensive software solutions designed to meet your unique business
            requirements and technical challenges.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 p-8"
              >
                <div
                  className={`w-16 h-16 ${service.color} rounded-lg flex items-center justify-center mb-6`}
                >
                  <IconComponent className="text-white h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-neutral-gray mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="text-sm text-neutral-gray space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href={service.link}>
                  <Button
                    className={`w-full ${service.color} hover:opacity-90 text-white py-3 font-semibold transition-colors`}
                  >
                    Learn More
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
