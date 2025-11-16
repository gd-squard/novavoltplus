// import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export interface ProductsPage {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
}

const products: ProductsPage[] = [
  {
    id: "1",
    name: "NovaDrive 12V 100Ah",
    category: "Automotive",
    price: 22999,
    image:
      "https://images.unsplash.com/photo-1672821939350-d55275fde5bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBiYXR0ZXJ5JTIwYXV0b21vdGl2ZXxlbnwxfHx8fDE3NjMxODE5NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "2",
    name: "NovaPower 48V 30Ah",
    category: "Industrial",
    price: 25999,
    image:
      "https://images.unsplash.com/photo-1738918922725-d70c666ddccb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwcG93ZXIlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzYzMjgwNjEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "3",
    name: "NovaHome 24V 150Ah",
    category: "Residential",
    price: 43999,
    image:
      "https://images.unsplash.com/photo-1626077641207-54883482bb0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGJhdHRlcnklMjBob21lfGVufDF8fHx8MTc2MzI4MDYxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: "4",
    name: "NovaEV 72V 30Ah",
    category: "Electric Vehicle",
    price: 39999,
    image:
      "https://images.unsplash.com/photo-1593941707874-ef25b8b4a92b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMHZlaGljbGUlMjBjaGFyZ2luZ3xlbnwxfHx8fDE3NjMyMTI4NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function ProductsPage() {
  return (
    <section id="products" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl mb-4">Our Products</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our range of high-quality lithium batteries for various
            applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover:shadow-xl transition-shadow"
            >
              <CardHeader className="p-0">
                <div className="aspect-square overflow-hidden bg-gray-100">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <Badge className="mb-2">{product.category}</Badge>
                <h3 className="text-xl mb-2">{product.name}</h3>
                {/* <p className="text-2xl text-blue-600">
                  ₹{product.price.toLocaleString()}
                </p> */}
              </CardContent>
              {/* <CardFooter className="p-6 pt-0 flex gap-2">
                <Button onClick={() => onAddToCart(product)} className="flex-1">
                  Add to Cart
                </Button>
                <Button variant="outline">Details</Button>
              </CardFooter> */}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
