
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CalendarDays, Search } from "lucide-react";
import { Helmet } from "react-helmet";

// Sample blog posts data. In a real application, this would come from a CMS or database
const allBlogPosts = [
  {
    id: 1,
    title: "How to Make Perfect Injera at Home",
    excerpt: "Learn the secrets to making authentic, tangy injera with the perfect texture using simple ingredients available worldwide.",
    content: "Injera is the staple bread of Ethiopia and Eritrea. It's a sourdough flatbread with a unique, slightly spongy texture. The secret to authentic injera is using teff flour and allowing proper fermentation...",
    image: "https://images.unsplash.com/photo-1567547921-06eced7d8dfa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
    date: "March 15, 2023",
    author: "Tigist Haile",
    slug: "perfect-injera-recipe",
    category: "Recipes"
  },
  {
    id: 2,
    title: "The History of Ethiopian Coffee Ceremonies",
    excerpt: "Discover the cultural significance and historical origins of Ethiopia's renowned coffee ceremony, a tradition that dates back centuries.",
    content: "The Ethiopian coffee ceremony is a central part of Ethiopian social and cultural life. It represents hospitality, respect, and friendship. The ceremony involves roasting coffee beans, grinding them, and brewing the coffee in a special pot called a jebena...",
    image: "https://images.unsplash.com/photo-1611162458324-a17a18a46f2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    date: "April 2, 2023",
    author: "Solomon Tesfaye",
    slug: "ethiopian-coffee-ceremony-history",
    category: "Culture"
  },
  {
    id: 3,
    title: "5 Essential Ethiopian Spices Every Kitchen Needs",
    excerpt: "Explore the foundational spices that give Ethiopian cuisine its distinctive and delicious flavor profile.",
    content: "Ethiopian cuisine is known for its complex, aromatic spice blends. These five essential spices—berbere, mitmita, korerima, koseret, and bessobela—form the backbone of Ethiopian cooking...",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    date: "May 10, 2023",
    author: "Makeda Abebe",
    slug: "essential-ethiopian-spices",
    category: "Food"
  },
  {
    id: 4,
    title: "Celebrating Timkat: Ethiopia's Colorful Epiphany Festival",
    excerpt: "Experience the vibrant traditions and spiritual significance of Timkat, one of Ethiopia's most important religious celebrations.",
    content: "Timkat, meaning 'baptism' in Amharic, is the Ethiopian Orthodox celebration of Epiphany. It commemorates the baptism of Jesus in the Jordan River and is one of Ethiopia's most colorful festivals...",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
    date: "January 25, 2023",
    author: "Solomon Tesfaye",
    slug: "timkat-festival-ethiopia",
    category: "Culture"
  },
  {
    id: 5,
    title: "How to Prepare Authentic Doro Wat at Home",
    excerpt: "Master the art of making Ethiopia's national dish with this step-by-step recipe for spicy chicken stew.",
    content: "Doro Wat is a spicy chicken stew that is considered Ethiopia's national dish. This rich, complex dish features tender chicken simmered in a berbere-spiced sauce...",
    image: "https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    date: "June 5, 2023",
    author: "Tigist Haile",
    slug: "authentic-doro-wat-recipe",
    category: "Recipes"
  },
  {
    id: 6,
    title: "Ethiopian Textiles: The Art and Symbolism of Traditional Fabrics",
    excerpt: "Explore the intricate patterns and cultural significance behind Ethiopia's renowned textile traditions.",
    content: "Ethiopian textiles are renowned for their intricate patterns, vibrant colors, and cultural significance. From the delicate white cotton of traditional habesha kemis dresses to the bold geometric patterns of handwoven gabbis...",
    image: "https://images.unsplash.com/photo-1603326193412-32316b3e2475?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2013&q=80",
    date: "July 12, 2023",
    author: "Makeda Abebe",
    slug: "ethiopian-textiles-art-symbolism",
    category: "Culture"
  }
];

const BlogCard = ({ post }: { post: typeof allBlogPosts[0] }) => {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all">
      <div className="aspect-video overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
      </div>
      <CardContent className="p-5">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <div className="flex items-center">
            <CalendarDays size={16} className="mr-1" />
            <span>{post.date}</span>
          </div>
          <span className="px-2 py-1 bg-habesha-injera text-habesha-coffee rounded-full text-xs">
            {post.category}
          </span>
        </div>
        <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
        <p className="text-gray-600 mb-4">{post.excerpt}</p>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">By {post.author}</span>
          <a 
            href={`/blog/${post.slug}`} 
            className="text-habesha-terracotta hover:text-habesha-berbere font-medium inline-block"
          >
            Read More →
          </a>
        </div>
      </CardContent>
    </Card>
  );
};

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  
  // Get unique categories
  const categories = ["All", ...new Set(allBlogPosts.map(post => post.category))];
  
  // Filter posts based on search and category
  const filteredPosts = allBlogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Helmet>
        <title>Recipes & Blog - HabeshaFlavorFind</title>
        <meta name="description" content="Explore authentic Ethiopian recipes, cultural insights, and food traditions. Learn how to prepare traditional dishes and discover the rich heritage of Ethiopia." />
      </Helmet>
      
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <div className="relative py-16 md:py-24 bg-cover bg-center" 
               style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1525059337994-6f2a1311b4d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2076&q=80')" }}>
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Recipes & Cultural Insights</h1>
                <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
                <p className="text-xl text-white mb-8">
                  Discover the rich culinary traditions and cultural heritage of Ethiopia.
                </p>
                
                {/* Search Bar */}
                <div className="relative max-w-md mx-auto">
                  <Input 
                    type="text"
                    placeholder="Search for articles..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/90 text-black placeholder:text-gray-500 h-12"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                </div>
              </div>
            </div>
          </div>
          
          {/* Blog Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              {/* Category Filters */}
              <div className="flex flex-wrap justify-center gap-2 mb-12">
                {categories.map((category) => (
                  <Button 
                    key={category}
                    variant={activeCategory === category ? "default" : "outline"}
                    onClick={() => setActiveCategory(category)}
                    className={activeCategory === category ? "bg-habesha-coffee text-white" : ""}
                  >
                    {category}
                  </Button>
                ))}
              </div>
              
              {/* Blog Posts Grid */}
              {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPosts.map(post => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-xl font-semibold mb-2">No articles found</h3>
                  <p className="text-gray-600">
                    Try adjusting your search or category filter to find what you're looking for.
                  </p>
                </div>
              )}
            </div>
          </section>
          
          <Newsletter />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Blog;
