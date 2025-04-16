
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const DonationCTA = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 z-0"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
          backgroundAttachment: "fixed" 
        }}
      ></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Support Our Mission</h2>
          <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
          <p className="text-lg mb-6">
            Help us connect more people with authentic Ethiopian products and traditions.
            Your contribution enables us to create more resources and support Ethiopian producers.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <Link to="/donate" className="w-full">
              <Button 
                className="w-full bg-habesha-amber hover:bg-habesha-gold text-habesha-coffee text-lg py-6"
              >
                Donate Today
              </Button>
            </Link>
            <Link to="/about" className="w-full">
              <Button 
                variant="outline" 
                className="w-full border-habesha-coffee text-habesha-coffee hover:bg-habesha-coffee hover:text-white text-lg py-6"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationCTA;
