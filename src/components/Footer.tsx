import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

export function Footer() {
  const quickLinks = [
    "About Us",
    "Products",
    "Services",
    "Contact",
    "Terms & Conditions",
    "Shipping Policy",
    "Refund Policy",
    "Privacy Policy",
  ];

  const productCategories = [
    "Automotive Batteries",
    "Industrial Batteries",
    "Residential Batteries",
    "EV Batteries",
    "Accessories",
  ];

  const socialLinks = [
    { icon: Facebook, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Instagram, href: "#" },
    { icon: Linkedin, href: "#" },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white">NV+</span>
              </div>
              <span className="text-xl text-white">Nova Volt Plus</span>
            </div>
            <p className="text-sm mb-4">
              Leading provider of premium lithium battery solutions with a
              commitment to quality, innovation, and customer satisfaction.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm hover:text-blue-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white text-lg mb-4">Products</h3>
            <ul className="space-y-2">
              {productCategories.map((product) => (
                <li key={product}>
                  <a
                    href="#"
                    className="text-sm hover:text-blue-400 transition-colors"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>11c Astabujam south street, kanchipuram 631501</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Phone className="h-4 w-4 mt-0.5 shrink-0" />
                <span>+91 7539900371</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Mail className="h-4 w-4 mt-0.5 shrink-0" />
                <span>tech.gokulnath@gmail.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Clock className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Mon-Sat: 9AM-6PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-center text-sm">
            © 2023 Nova Volt Plus. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
