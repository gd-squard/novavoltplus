import { ImageWithFallback } from "./figma/ImageWithFallback";
import { MapPin } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl mb-4">About Nova Volt Plus</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Leading the energy revolution with innovative lithium battery
            solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-gray-700">
              Founded in 2015, Nova Volt Plus has established itself as a
              trusted provider of premium lithium battery solutions. Our mission
              is to deliver reliable, high-performance energy storage systems
              that power homes, businesses, and vehicles with exceptional
              efficiency and sustainability.
            </p>
            <p className="text-gray-700">
              With a team of experienced engineers and technicians, we offer
              end-to-end services from product selection and installation to
              maintenance and recycling. Our commitment to quality and customer
              satisfaction has made us the preferred choice for lithium battery
              solutions across India.
            </p>
            <p className="text-gray-700">
              We continuously invest in research and development to bring the
              latest advancements in battery technology to our customers,
              ensuring they benefit from improved performance, longer lifespan,
              and reduced environmental impact.
            </p>

            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
              <MapPin className="h-5 w-5 text-blue-600 mt-1 shrink-0" />
              <div>
                <p className="text-sm text-gray-600">Our Location</p>
                <p>Kanchipuram, Tamil Nadu</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-4/3 rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1580835921597-91c6b459c917?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMHRlYW0lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2MzI4MDYxMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Nova Volt Plus team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
