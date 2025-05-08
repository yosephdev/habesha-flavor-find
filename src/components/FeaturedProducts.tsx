
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Enhanced featured products data with more realistic product information
const featuredProducts = [
  {
    id: 1,
    name: "Mekelesha Ethiopian Berbere Spice",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Authentic Ethiopian berbere blend with over 15 spices including chili peppers, fenugreek, and Ethiopian cardamom. Perfect for Doro Wat and other traditional dishes.",
    affiliateLink: "https://www.amazon.com/dp/B07NXSW5ZK",
    category: "Spices"
  },
  {
    id: 2,
    name: "Bob's Red Mill Organic Teff Flour",
    image: "https://images.unsplash.com/photo-1586444248879-bc604a72be4c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
    description: "Premium 100% stone ground organic teff flour, the essential ingredient for authentic injera. Grown in Idaho with Ethiopian teff seeds.",
    affiliateLink: "https://www.amazon.com/dp/B009RVKW6U",
    category: "Traditional Foods"
  },
  {
    id: 3,
    name: "Traditional Ethiopian Coffee Ceremony Set",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Complete handcrafted clay jebena coffee pot set with 6 ceramic sini cups, incense burner, and coffee roasting pan for authentic Ethiopian buna ceremonies.",
    affiliateLink: "https://www.etsy.com/listing/1058249042/ethiopian-coffee-ceremony-set",
    category: "Cultural Goods"
  },
  {
    id: 4,
    name: "Yirgacheffe Ethiopian Coffee Beans",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2161&q=80",
    description: "Fresh roasted whole bean Yirgacheffe coffee with bright citrus notes, floral aromas, and chocolate undertones. Sourced from family farms in the highlands of Ethiopia.",
    affiliateLink: "https://www.amazon.com/dp/B08L6WP5CS",
    category: "Traditional Foods"
  }
];

const ProductCard = ({ product }: { product: typeof featuredProducts[0] }) => {
  return (
    <Card className="overflow-hidden h-full transition-transform hover:shadow-lg hover:-translate-y-1">
      <div className="aspect-video overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
      </div>
      <CardContent className="p-5">
        <div className="mb-2">
          <span className="inline-block px-2 py-1 text-xs font-medium bg-habesha-injera text-habesha-coffee rounded-full">
            {product.category}
          </span>
        </div>
        <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-4">{product.description}</p>
        <a 
          href={product.affiliateLink} 
          target="_blank" 
          rel="noopener noreferrer sponsored"
          className="inline-flex items-center text-habesha-terracotta hover:text-habesha-berbere font-medium text-sm"
        >
          View on Amazon <ExternalLink size={14} className="ml-1" />
        </a>
      </CardContent>
    </Card>
  );
};

const FeaturedProducts = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Discover Ethiopian Delights</h2>
          <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600">
            Explore our curated selection of authentic Ethiopian products from trusted retailers around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/products">
            <Button className="bg-habesha-coffee hover:bg-habesha-teff text-white px-8">
              View All Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
