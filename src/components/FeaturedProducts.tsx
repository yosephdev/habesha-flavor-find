
import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Enhanced featured products data with comprehensive affiliate product information
const featuredProducts = [
  {
    id: 1,
    name: "Berbere Spice Blend",
    image: "/images/ethiopian-spices.png",
    description: "Complex and aromatic Ethiopian blend featuring paprika, cayenne pepper, onion, fenugreek, cardamom, ginger, nutmeg, cinnamon, and coriander. Ideal for traditional stews or as a dry rub for meats.",
    price: "$8.95",
    affiliateLink: "https://www.spiceandtea.com/products/berbere-spice-blend",
    category: "Essential Spices",
    rating: "4.8/5",
    vendor: "The Spice & Tea Exchange"
  },
  {
    id: 2,
    name: "Bob's Red Mill 100% Whole Grain Teff Flour",
    image: "/images/injera-making.png",
    description: "Pleasantly light, whole grain flour with a unique nutty flavor. Made from ancient teff grain, naturally gluten-free and a good source of iron and fiber. Traditional ingredient for making injera.",
    price: "$6.99",
    affiliateLink: "https://www.walmart.com/ip/Bob-s-Red-Mill-Teff-Flour-20-oz/567986437",
    category: "Flour & Grains",
    rating: "4.7/5",
    vendor: "Bob's Red Mill"
  },
  {
    id: 3,
    name: "Handcrafted Ethiopian Coffee Ceremony Set",
    image: "/images/coffee-ceremony.png",
    description: "Authentic handcrafted coffee ceremony set including traditional clay coffee pot (jebena), handleless ceramic cups (finjal), incense burner, and serving tray. Perfect for hosting traditional ceremonies at home.",
    price: "$75.00",
    affiliateLink: "https://www.etsy.com/market/ethiopian_coffee_set",
    category: "Cultural Items",
    rating: "4.9/5",
    vendor: "Etsy Artisans"
  },
  {
    id: 4,
    name: "Ethiopia Dry Process Yirga Cheffe Konga",
    image: "/images/coffee-ceremony.png",
    description: "Premium single-origin Grade 1 green coffee from Konga station. Direct-trade coffee with abundant sweetness, tasting notes of raspberry, blueberry compote, dried peach, and aromatic dried florals.",
    price: "$7.25",
    affiliateLink: "https://www.sweetmarias.com/ethiopia-dry-process-yirga-cheffe-konga-8132.html",
    category: "Coffee Beans",
    rating: "4.8/5",
    vendor: "Sweet Maria's Coffee"
  },
  {
    id: 5,
    name: "Mitmita Hot Chili Blend",
    image: "/images/ethiopian-spices.png",
    description: "Fiery and aromatic hot chili pepper blend featuring Bird's Eye Chili, Korerima (Black Cardamom), Nigella Seed, clove, ginger, and cinnamon. Essential for authentic Ethiopian cuisine, traditionally used for Kitfo.",
    price: "$12.99",
    affiliateLink: "https://www.brundo.com/products/mitmita-hot-chili-pepper-blend-condiment",
    category: "Essential Spices",
    rating: "4.6/5",
    vendor: "Brundo Spice Company"
  },
  {
    id: 6,
    name: "Organic Niter Kibbeh Ghee",
    image: "/images/traditional-food.png",
    description: "Traditional Ethiopian spiced clarified butter made from grass-fed cow milk. Infused with organic spices creating subtle curry flavor and aroma. Key ingredient in many Habesha dishes, suitable for high-heat cooking.",
    price: "$14.99",
    affiliateLink: "https://www.walmart.com/ip/Pure-Indian-Foods-Organic-Niter-Kibbeh-Ghee-7-8-oz-220-g/5070059665",
    category: "Cooking Essentials",
    rating: "4.7/5",
    vendor: "Pure Indian Foods"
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
        <div className="flex justify-between items-start mb-2">
          <span className="inline-block px-2 py-1 text-xs font-medium bg-habesha-injera text-habesha-coffee rounded-full">
            {product.category}
          </span>
          <span className="text-lg font-bold text-habesha-terracotta">{product.price}</span>
        </div>
        <h3 className="text-lg font-semibold mb-2 truncate">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>{product.description}</p>
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-gray-500">by {product.vendor}</span>
          <span className="text-sm font-medium text-yellow-600">★ {product.rating}</span>
        </div>
        <a 
          href={product.affiliateLink} 
          target="_blank" 
          rel="noopener noreferrer sponsored"
          className="inline-flex items-center justify-center w-full bg-habesha-terracotta hover:bg-habesha-berbere text-white font-medium text-sm py-2 px-4 rounded transition-colors"
        >
          View Product <ExternalLink size={14} className="ml-1" />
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Curated Affiliate Products</h2>
          <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-gray-600 mb-4">
            Discover authentic Ethiopian ingredients, spices, and cultural items carefully selected for quality and authenticity. 
            These products help you create traditional dishes and experience Ethiopian culture at home.
          </p>
          <p className="text-sm text-gray-500 italic">
            We participate in affiliate marketing programs. When you purchase through our links, we may earn a commission at no extra cost to you. This helps us maintain and grow the platform.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/products">
            <Button className="bg-habesha-coffee hover:bg-habesha-teff text-white px-8">
              Explore Restaurant Directory
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
