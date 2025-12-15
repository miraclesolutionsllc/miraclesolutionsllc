import { Link } from "wouter";
import { Linkedin, Twitter, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-tech-navy text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Miracle Solutions</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Professional software development services that drive digital
              transformation and business growth.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/services/custom-software">
                  <span className="hover:text-white transition-colors cursor-pointer">
                    Custom Software Development
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services/cloud-migration">
                  <span className="hover:text-white transition-colors cursor-pointer">
                    Cloud Migration
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services/quality-assurance">
                  <span className="hover:text-white transition-colors cursor-pointer">
                    Quality Assurance
                  </span>
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  DevOps Services
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about">
                  <span className="hover:text-white transition-colors cursor-pointer">About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/portfolio">
                  <span className="hover:text-white transition-colors cursor-pointer">Portfolio</span>
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="https://miracleautomation.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  Miracle Automation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>contact@miraclesolutionsllc.com</li>
              <li>+1 (917) 859-4203</li>
              <li>Hackensack, NJ</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-300">
          <p>&copy; 2025 Miracle Solutions LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
