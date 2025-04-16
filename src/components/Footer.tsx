
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real application, you would implement newsletter signup functionality
    alert("Thank you for subscribing to our newsletter!");
  };

  return (
    <footer className="bg-habesha-coffee text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-xl font-bold">
                Habesha<span className="text-habesha-amber">Flavor</span>Find
              </span>
            </Link>
            <p className="text-sm mb-4">
              Your gateway to authentic Ethiopian products, recipes, and cultural resources.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-habesha-amber transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-habesha-amber transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-habesha-amber transition-colors">
                <Twitter size={20} />
              </a>
              <a href="mailto:info@habeshaflavorsfind.com" className="hover:text-habesha-amber transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-habesha-amber transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/products" className="text-sm hover:text-habesha-amber transition-colors">Products</Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm hover:text-habesha-amber transition-colors">Recipes & Blog</Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-habesha-amber transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/donate" className="text-sm hover:text-habesha-amber transition-colors">Support Our Mission</Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/blog" className="text-sm hover:text-habesha-amber transition-colors">Ethiopian Recipes</Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm hover:text-habesha-amber transition-colors">Cultural Insights</Link>
              </li>
              <li>
                <Link to="/products" className="text-sm hover:text-habesha-amber transition-colors">Where to Buy</Link>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-habesha-amber transition-colors">Community Events</a>
              </li>
              <li>
                <a href="#" className="text-sm hover:text-habesha-amber transition-colors">FAQs</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4">Subscribe</h3>
            <p className="text-sm mb-4">
              Stay updated with our latest recipes, product finds, and cultural events.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <Input 
                type="email" 
                placeholder="Your email address" 
                required 
                className="bg-white/10 border-white/20 placeholder:text-white/50 text-white"
              />
              <Button type="submit" className="w-full bg-habesha-amber hover:bg-habesha-gold text-habesha-coffee">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm">
          <p>© {new Date().getFullYear()} HabeshaFlavorFind. All rights reserved.</p>
          <p className="mt-2">
            <Link to="#" className="hover:text-habesha-amber transition-colors">Privacy Policy</Link>
            {" • "}
            <Link to="#" className="hover:text-habesha-amber transition-colors">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
