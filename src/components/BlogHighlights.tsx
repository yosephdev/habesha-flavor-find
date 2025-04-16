
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CalendarDays } from "lucide-react";

// Sample blog posts data. In a real application, this would come from a CMS or database
const blogPosts = [
  {
    id: 1,
    title: "How to Make Perfect Injera at Home",
    excerpt: "Learn the secrets to making authentic, tangy injera with the perfect texture using simple ingredients available worldwide.",
    image: "https://images.unsplash.com/photo-1567547921-06eced7d8dfa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
    date: "March 15, 2023",
    slug: "perfect-injera-recipe"
  },
  {
    id: 2,
    title: "The History of Ethiopian Coffee Ceremonies",
    excerpt: "Discover the cultural significance and historical origins of Ethiopia's renowned coffee ceremony, a tradition that dates back centuries.",
    image: "https://images.unsplash.com/photo-1611162458324-a17a18a46f2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    date: "April 2, 2023",
    slug: "ethiopian-coffee-ceremony-history"
  },
  {
    id: 3,
    title: "5 Essential Ethiopian Spices Every Kitchen Needs",
    excerpt: "Explore the foundational spices that give Ethiopian cuisine its distinctive and delicious flavor profile.",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    date: "May 10, 2023",
    slug: "essential-ethiopian-spices"
  }
];

const BlogCard = ({ post }: { post: typeof blogPosts[0] }) => {
  return (
    <Card className="overflow-hidden h-full hover:shadow-lg transition-all">
      <div className="aspect-video overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
      </div>
      <CardContent className="p-5">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <CalendarDays size={16} className="mr-1" />
          <span>{post.date}</span>
        </div>
        <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
        <p className="text-gray-600 mb-4">{post.excerpt}</p>
        <Link 
          to={`/blog/${post.slug}`} 
          className="text-habesha-terracotta hover:text-habesha-berbere font-medium inline-block"
        >
          Read More →
        </Link>
      </CardContent>
    </Card>
  );
};

const BlogHighlights = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore Ethiopian Culture</h2>
          <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600">
            Discover authentic recipes, traditions, and cultural insights from Ethiopia's rich heritage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {blogPosts.map(post => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <div className="text-center">
          <Link to="/blog">
            <Button className="bg-habesha-coffee hover:bg-habesha-teff text-white px-8">
              View All Articles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogHighlights;
