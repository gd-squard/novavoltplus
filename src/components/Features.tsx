import { Zap, Shield, Leaf, Headphones } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "High Performance",
    description:
      "Our batteries deliver exceptional power output and longer lifespan compared to traditional options.",
  },
  {
    icon: Shield,
    title: "Safety First",
    description:
      "Built with advanced safety features including thermal protection and short-circuit prevention.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly",
    description:
      "Environmentally conscious design with recyclable materials and reduced carbon footprint.",
  },
  {
    icon: Headphones,
    title: "Expert Support",
    description:
      "Our technical team provides professional installation, maintenance, and troubleshooting services.",
  },
];

export function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl mb-4">
            Why Choose Nova Volt Plus?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide cutting-edge lithium battery technology with exceptional
            service and support
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 bg-linear-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
