import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Ravi Kumar",
      title: "CEO, Krisam Industries",
      initials: "RK",
      color: "bg-corporate-blue",
      rating: 5,
      content: "Miracle Solutions delivered exactly what we needed. Their custom software solution streamlined our operations and increased our efficiency by 35%.",
    },
    {
      name: "Lisa Johnson",
      title: "IT Director, Global Logistics Co",
      initials: "LJ",
      color: "bg-accent-cyan",
      rating: 5,
      content: "The cloud migration project was seamless. Their expertise saved us months of development time and significantly reduced our infrastructure costs.",
    },
    {
      name: "David Wilson",
      title: "Product Manager, FinTech Solutions",
      initials: "DW",
      color: "bg-green-500",
      rating: 5,
      content: "Outstanding quality assurance services. Their testing protocols caught critical issues before deployment, saving us from potential disasters.",
    },
  ];

  return (
    <section className="py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Client Testimonials
          </h2>
          <p className="text-xl text-neutral-gray max-w-3xl mx-auto">
            See what our clients say about their experience working with Miracle
            Solutions LLC.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-neutral-gray mb-6 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="flex items-center">
                <div
                  className={`w-12 h-12 ${testimonial.color} rounded-full flex items-center justify-center mr-4`}
                >
                  <span className="text-white font-semibold">
                    {testimonial.initials}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-neutral-gray">
                    {testimonial.title}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
