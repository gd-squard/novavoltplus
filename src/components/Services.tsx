import { Wrench, Settings, Recycle, Lightbulb, Shield } from "lucide-react";
import { Card, CardContent, CardHeader } from "./ui/card";

const services = [
  {
    icon: Wrench,
    title: "Battery Installation",
    description:
      "Professional installation services for all types of lithium batteries with proper safety protocols and configuration.",
  },
  {
    icon: Settings,
    title: "Maintenance & Repair",
    description:
      "Regular maintenance, diagnostics, and repair services to ensure optimal battery performance and longevity.",
  },
  {
    icon: Recycle,
    title: "Battery Recycling",
    description:
      "Environmentally responsible disposal and recycling of old batteries in compliance with regulations.",
  },
  {
    icon: Lightbulb,
    title: "Custom Solutions",
    description:
      "Tailored battery systems designed to meet specific power requirements for unique applications.",
  },
  {
    icon: Shield,
    title: "Warranty Services",
    description:
      "Comprehensive warranty coverage and claim processing for all our products and installations.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive battery solutions from installation to maintenance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="w-12 h-12 bg-linear-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl">{service.title}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
