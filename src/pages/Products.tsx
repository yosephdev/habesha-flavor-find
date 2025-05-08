import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink, Search } from "lucide-react";
import { Helmet } from "react-helmet";

// Sample product data with realistic details
const allProducts = [
  {
    id: 1,
    name: "Mekelesha Ethiopian Berbere Spice",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Authentic Ethiopian berbere blend with over 15 spices including chili peppers, fenugreek, and Ethiopian cardamom. Perfect for Doro Wat and other traditional dishes.",
    affiliateLink: "https://www.amazon.com/dp/B07NXSW5ZK",
    category: "Spices",
    retailer: "Amazon",
    price: "$12.99"
  },
  {
    id: 2,
    name: "Bob's Red Mill Organic Teff Flour",
    image: "https://images.unsplash.com/photo-1586444248879-bc604a72be4c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
    description: "Premium 100% stone ground organic teff flour, the essential ingredient for authentic injera. Grown in Idaho with Ethiopian teff seeds.",
    affiliateLink: "https://www.amazon.com/dp/B009RVKW6U",
    category: "Traditional Foods",
    retailer: "Amazon",
    price: "$15.99"
  },
  {
    id: 3,
    name: "Traditional Ethiopian Coffee Ceremony Set",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Complete handcrafted clay jebena coffee pot set with 6 ceramic sini cups, incense burner, and coffee roasting pan for authentic Ethiopian buna ceremonies.",
    affiliateLink: "https://www.etsy.com/listing/1058249042/ethiopian-coffee-ceremony-set",
    category: "Cultural Goods",
    retailer: "Etsy",
    price: "$129.99"
  },
  {
    id: 4,
    name: "Eleni's Kitchen Shiro Powder",
    image: "https://images.unsplash.com/photo-1599940778173-e859d057a264?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2127&q=80",
    description: "Ready-to-cook Ethiopian chickpea powder for authentic Shiro Wat. Made from roasted chickpeas, berbere, and Ethiopian spices. Vegan and gluten-free.",
    affiliateLink: "https://www.amazon.com/dp/B07DLZPNXK",
    category: "Traditional Foods",
    retailer: "Amazon",
    price: "$9.99"
  },
  {
    id: 5,
    name: "Yirgacheffe Ethiopian Coffee Beans",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2161&q=80",
    description: "Fresh roasted whole bean Yirgacheffe coffee with bright citrus notes, floral aromas, and chocolate undertones. Sourced from family farms in the highlands of Ethiopia.",
    affiliateLink: "https://www.amazon.com/dp/B08L6WP5CS",
    category: "Traditional Foods",
    retailer: "Amazon",
    price: "$17.99"
  },
  {
    id: 6,
    name: "Handwoven Ethiopian Mesob Basket",
    image: "https://images.unsplash.com/photo-1557330359-ffb0deed6163?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Colorful traditional mesob basket handcrafted by artisans in Ethiopia. Perfect for serving injera or as a stunning decorative piece. Each piece is unique.",
    affiliateLink: "https://www.etsy.com/listing/923640322/ethiopian-mesob-basket",
    category: "Cultural Goods",
    retailer: "Etsy",
    price: "$89.99"
  },
  {
    id: 7,
    name: "Tazama Ethiopian Mitmita Spice",
    image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Fiery hot traditional Ethiopian spice blend with bird's eye chilis, cardamom, cloves, and salt. Perfect for kitfo, tibs, and awaze sauce.",
    affiliateLink: "https://www.amazon.com/dp/B09GFLMJ3G",
    category: "Spices",
    retailer: "Amazon",
    price: "$11.99"
  },
  {
    id: 8,
    name: "Ethiopian Habesha Kemis Dress - White",
    image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
    description: "Handmade traditional Ethiopian white cotton dress with intricate colorful embroidery. Perfect for cultural celebrations and special occasions.",
    affiliateLink: "https://www.etsy.com/listing/1139025921/ethiopian-habesha-kemis",
    category: "Cultural Goods",
    retailer: "Etsy",
    price: "$159.99"
  },
  {
    id: 9,
    name: "Korerima Ethiopian Black Cardamom",
    image: "https://images.unsplash.com/photo-1567647753830-de3fe7ce9f28?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    description: "Whole Ethiopian black cardamom pods with a complex smoky, citrusy flavor. Essential for authentic berbere, niter kibbeh, and many Ethiopian dishes.",
    affiliateLink: "https://www.amazon.com/dp/B07H29HT7L",
    category: "Spices",
    retailer: "Amazon",
    price: "$8.99"
  },
  {
    id: 10,
    name: "Ethiopian Orthodox Hand Cross",
    image: "https://images.unsplash.com/photo-1535083783855-76ae62b32914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1675&q=80",
    description: "Handcrafted brass Ethiopian Orthodox cross with intricate filigree work. A beautiful symbol of Ethiopia's ancient Christian heritage and craftsmanship.",
    affiliateLink: "https://www.etsy.com/listing/1036181942/ethiopian-orthodox-cross",
    category: "Cultural Goods",
    retailer: "Etsy",
    price: "$69.99"
  },
  {
    id: 11,
    name: "Ethiopian Niter Kibbeh (Spiced Clarified Butter)",
    image: "https://images.unsplash.com/photo-1589985270958-b90aea486272?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    description: "Traditional spiced clarified butter infused with cardamom, fenugreek, and other Ethiopian spices. The secret ingredient that gives Ethiopian cuisine its distinctive flavor.",
    affiliateLink: "https://www.amazon.com/dp/B09QFHYPDN",
    category: "Traditional Foods",
    retailer: "Amazon",
    price: "$19.99"
  },
  {
    id: 12,
    name: "Handwoven Ethiopian Gabi Blanket",
    image: "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    description: "Luxurious handwoven cotton blanket made by Ethiopian artisans. Traditional craftsmanship creates this warm, breathable layer perfect for all seasons.",
    affiliateLink: "https://www.etsy.com/listing/1111739608/ethiopian-gabi-blanket",
    category: "Cultural Goods",
    retailer: "Etsy",
    price: "$139.99"
  }
];

// Enhanced retailer data with more specific information
const retailers = [
  {
    id: 1,
    name: "Amazon",
    logo: "https://via.placeholder.com/150",
    description: "The largest selection of Ethiopian products with global shipping, competitive pricing, and fast delivery. Offers Ethiopian spices, teff flour, coffee beans, and more.",
    link: "https://www.amazon.com/s?k=ethiopian+products"
  },
  {
    id: 2,
    name: "Etsy",
    logo: "https://via.placeholder.com/150",
    description: "Handcrafted Ethiopian cultural items from independent sellers worldwide. Find authentic textiles, baskets, coffee ceremony sets, and traditional artwork.",
    link: "https://www.etsy.com/search?q=ethiopian"
  },
  {
    id: 3,
    name: "Habesha Mart",
    logo: "https://via.placeholder.com/150",
    description: "Specialty store dedicated exclusively to authentic Ethiopian and Eritrean products. Family-owned business offering hard-to-find items with global shipping.",
    link: "https://www.habeshamart.com"
  },
  {
    id: 4,
    name: "Addis Mercato",
    logo: "https://via.placeholder.com/150",
    description: "Premium Ethiopian grocery store with online shipping throughout Europe. Specializes in fresh Ethiopian ingredients, spice blends, and traditional foods.",
    link: "https://www.addismercato.com"
  },
  {
    id: 5,
    name: "Brundo Spice Company",
    logo: "https://via.placeholder.com/150",
    description: "Direct-from-Ethiopia spice company offering the freshest and most authentic berbere, mitmita, and other Ethiopian spice blends and ingredients.",
    link: "https://www.brundo.com"
  }
];

const ProductCard = ({ product }: { product: typeof allProducts[0] }) => {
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
          <span className="text-habesha-terracotta font-semibold">{product.price}</span>
        </div>
        <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-4">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-500">via {product.retailer}</span>
          <a 
            href={product.affiliateLink} 
            target="_blank" 
            rel="noopener noreferrer sponsored"
            className="inline-flex items-center text-habesha-terracotta hover:text-habesha-berbere font-medium text-sm"
          >
            Shop Now <ExternalLink size={14} className="ml-1" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

const RetailerCard = ({ retailer }: { retailer: typeof retailers[0] }) => {
  return (
    <Card className="overflow-hidden h-full hover:shadow-lg transition-all">
      <CardContent className="p-5">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
            <img 
              src={retailer.logo} 
              alt={retailer.name} 
              className="max-w-[80%] max-h-[80%]"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="text-lg font-semibold mb-2">{retailer.name}</h3>
            <p className="text-sm text-gray-600 mb-4">{retailer.description}</p>
            <a 
              href={retailer.link} 
              target="_blank" 
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center text-habesha-terracotta hover:text-habesha-berbere font-medium text-sm"
            >
              Visit Retailer <ExternalLink size={14} className="ml-1" />
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const Products = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  
  // Filter products based on search term and active category
  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });
  
  // Get unique categories from products
  const categories = ["all", ...new Set(allProducts.map(product => product.category))];

  return (
    <>
      <Helmet>
        <title>Ethiopian Products - HabeshaFlavorFind</title>
        <meta name="description" content="Discover and shop for authentic Ethiopian products from trusted retailers worldwide. From spices to cultural goods and traditional foods." />
      </Helmet>
      
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <div className="relative py-16 md:py-24 bg-cover bg-center" 
               style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')" }}>
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Authentic Ethiopian Products</h1>
                <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
                <p className="text-xl text-white mb-8">
                  Discover carefully curated Ethiopian products from trusted retailers worldwide.
                </p>
                
                {/* Search Bar */}
                <div className="relative max-w-md mx-auto">
                  <Input 
                    type="text"
                    placeholder="Search for products..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/90 text-black placeholder:text-gray-500 h-12"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                </div>
              </div>
            </div>
          </div>
          
          {/* Products Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <Tabs defaultValue="products" className="w-full">
                <TabsList className="w-full max-w-md mx-auto mb-8 justify-center">
                  <TabsTrigger value="products" className="flex-1">Products</TabsTrigger>
                  <TabsTrigger value="retailers" className="flex-1">Retailers</TabsTrigger>
                </TabsList>
                
                <TabsContent value="products">
                  {/* Category Filters */}
                  <div className="flex flex-wrap justify-center gap-2 mb-8">
                    {categories.map((category) => (
                      <Button 
                        key={category}
                        variant={activeCategory === category ? "default" : "outline"}
                        onClick={() => setActiveCategory(category)}
                        className={activeCategory === category ? "bg-habesha-coffee text-white" : ""}
                      >
                        {category === "all" ? "All Categories" : category}
                      </Button>
                    ))}
                  </div>
                  
                  {/* Products Grid */}
                  {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <h3 className="text-xl font-semibold mb-2">No products found</h3>
                      <p className="text-gray-600">
                        Try adjusting your search or filters to find what you're looking for.
                      </p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="retailers">
                  <div className="max-w-3xl mx-auto space-y-6">
                    {retailers.map(retailer => (
                      <RetailerCard key={retailer.id} retailer={retailer} />
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
              
              <div className="bg-habesha-injera p-6 rounded-lg mt-16 max-w-3xl mx-auto">
                <h3 className="text-lg font-semibold mb-2">Affiliate Disclosure</h3>
                <p className="text-sm text-gray-700">
                  HabeshaFlavorFind participates in affiliate programs. When you click on links to various retailers on our site and make a purchase, this can result in our earning a commission. Affiliate relationships do not affect our product recommendations or evaluations.
                </p>
              </div>
            </div>
          </section>
          
          <Newsletter />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Products;
