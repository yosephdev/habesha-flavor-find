
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-20 md:py-32" 
         style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1560035285-64808ba47bda?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80')" }}>
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Your Gateway to Authentic Ethiopian Products
          </h1>
          <div className="w-24 h-1 bg-habesha-amber mx-auto mb-6"></div>
          <p className="text-xl text-white mb-8">
            Discover, explore, and connect with the rich flavors and cultural treasures of Ethiopia, no matter where you are in the world.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/products">
              <Button className="bg-habesha-terracotta hover:bg-habesha-berbere text-white border-2 border-habesha-terracotta px-6 py-6 text-lg">
                Find Ethiopian Products
              </Button>
            </Link>
            <Link to="/blog">
              <Button variant="outline" className="bg-transparent hover:bg-white/10 text-white border-2 border-white px-6 py-6 text-lg">
                Explore Recipes
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
