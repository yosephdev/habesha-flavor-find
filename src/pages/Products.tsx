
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

// Sample product data. In a real application, this would come from a database or API
const allProducts = [
  {
    id: 1,
    name: "Ethiopian Berbere Spice Blend",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Authentic Ethiopian berbere spice mix, perfect for traditional dishes like Doro Wat.",
    affiliateLink: "https://www.amazon.com/example-berbere-spice",
    category: "Spices",
    retailer: "Amazon",
    price: "$9.99"
  },
  {
    id: 2,
    name: "Organic Teff Flour",
    image: "https://images.unsplash.com/photo-1586444248879-bc604a72be4c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
    description: "Premium organic teff flour for making authentic injera and other traditional breads.",
    affiliateLink: "https://www.amazon.com/example-teff-flour",
    category: "Traditional Foods",
    retailer: "Amazon",
    price: "$12.99"
  },
  {
    id: 3,
    name: "Ethiopian Coffee Ceremony Set",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Complete traditional coffee ceremony set with jebena, cups, and roasting pan.",
    affiliateLink: "https://www.etsy.com/example-coffee-ceremony",
    category: "Cultural Goods",
    retailer: "Etsy",
    price: "$89.99"
  },
  {
    id: 4,
    name: "Ethiopian Shiro Powder",
    image: "https://images.unsplash.com/photo-1599940778173-e859d057a264?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2127&q=80",
    description: "Traditional chickpea powder for making Shiro Wat, a staple Ethiopian dish.",
    affiliateLink: "https://www.amazon.com/example-shiro-powder",
    category: "Spices",
    retailer: "Amazon",
    price: "$11.99"
  },
  {
    id: 5,
    name: "Ethiopian Traditional Coffee Beans",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2161&q=80",
    description: "Organic, fair-trade coffee beans from Ethiopia's highlands, with complex floral and fruit notes.",
    affiliateLink: "https://www.amazon.com/example-ethiopian-coffee",
    category: "Traditional Foods",
    retailer: "Amazon",
    price: "$14.99"
  },
  {
    id: 6,
    name: "Handwoven Ethiopian Basket",
    image: "https://images.unsplash.com/photo-1557330359-ffb0deed6163?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Authentic mesob basket handcrafted by Ethiopian artisans, perfect for serving injera.",
    affiliateLink: "https://www.etsy.com/example-mesob-basket",
    category: "Cultural Goods",
    retailer: "Etsy",
    price: "$59.99"
  },
  {
    id: 7,
    name: "Ethiopian Mitmita Spice",
    image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    description: "Hot and aromatic Ethiopian spice blend featuring bird's eye chilis, cardamom, cloves and salt.",
    affiliateLink: "https://www.amazon.com/example-mitmita-spice",
    category: "Spices",
    retailer: "Amazon",
    price: "$8.99"
  },
  {
    id: 8,
    name: "Ethiopian Traditional Dress - Habesha Kemis",
    image: "https://images.unsplash.com/photo-1605518216938-7c31b7b14ad0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
    description: "Handmade Ethiopian traditional white cotton dress with colorful embroidery details.",
    affiliateLink: "https://www.etsy.com/example-habesha-kemis",
    category: "Cultural Goods",
    retailer: "Etsy",
    price: "$129.99"
  }
];

// Sample retailer data
const retailers = [
  {
    id: 1,
    name: "Amazon",
    logo: "https://via.placeholder.com/150",
    description: "Wide selection of Ethiopian products with global shipping and fast delivery.",
    link: "https://www.amazon.com"
  },
  {
    id: 2,
    name: "Etsy",
    logo: "https://via.placeholder.com/150",
    description: "Handcrafted and unique Ethiopian cultural items from independent sellers worldwide.",
    link: "https://www.etsy.com"
  },
  {
    id: 3,
    name: "Habesha Mart",
    logo: "https://via.placeholder.com/150",
    description: "Specialty store dedicated to authentic Ethiopian and Eritrean products.",
    link: "https://example.com/habesha-mart"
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
