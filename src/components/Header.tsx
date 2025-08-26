import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <span className="text-2xl font-bold text-habesha-coffee">
            Habesha<span className="text-habesha-terracotta">Flavor</span>Find
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="font-medium hover:text-habesha-terracotta transition-colors">
            Home
          </Link>
          <Link to="/products" className="font-medium hover:text-habesha-terracotta transition-colors">
            Products
          </Link>
          <Link to="/blog" className="font-medium hover:text-habesha-terracotta transition-colors">
            Recipes & Blog
          </Link>
          <Link to="/about" className="font-medium hover:text-habesha-terracotta transition-colors">
            About Us
          </Link>
          <Link to="/donate">
            <Button className="bg-habesha-terracotta hover:bg-habesha-coffee text-white">
              Support Us
            </Button>
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-habesha-coffee"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white">
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <Link 
              to="/" 
              className="font-medium py-2 hover:text-habesha-terracotta transition-colors"
              onClick={toggleMenu}
            >
              Home
            </Link>
            <Link 
              to="/products" 
              className="font-medium py-2 hover:text-habesha-terracotta transition-colors"
              onClick={toggleMenu}
            >
              Products
            </Link>
            <Link 
              to="/blog" 
              className="font-medium py-2 hover:text-habesha-terracotta transition-colors"
              onClick={toggleMenu}
            >
              Recipes & Blog
            </Link>
            <Link 
              to="/recommendation" 
              className="font-medium py-2 hover:text-habesha-terracotta transition-colors"
              onClick={toggleMenu}
            >
              Recommendation
            </Link>
            <Link 
              to="/about" 
              className="font-medium py-2 hover:text-habesha-terracotta transition-colors"
              onClick={toggleMenu}
            >
              About Us
            </Link>
            <Link 
              to="/donate"
              onClick={toggleMenu}
            >
              <Button className="w-full bg-habesha-terracotta hover:bg-habesha-coffee text-white">
                Support Us
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
