import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-tech-navy via-corporate-blue to-accent-cyan text-white">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div
        className="relative bg-cover bg-center bg-no-repeat min-h-screen flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-tech-navy/90 to-corporate-blue/80"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Your Business with{" "}
              <span className="text-accent-cyan">Custom Software</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              Enterprise-grade software development, cloud migration, and quality
              assurance services that drive digital transformation and accelerate
              business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-accent-cyan hover:bg-cyan-500 text-white px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
                >
                  Get Started Today
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white hover:text-corporate-blue px-8 py-4 text-lg font-semibold transition-all"
                >
                  View Our Portfolio
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
