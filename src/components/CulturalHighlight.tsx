
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CulturalHighlight = () => {
  return (
    <section className="py-16 bg-habesha-injera">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold mb-4">Celebrating Ethiopian Culture</h2>
            <div className="w-16 h-1 bg-habesha-amber mb-6"></div>
            <p className="text-gray-700 mb-4">
              Ethiopia is one of the world's oldest civilizations with a rich cultural heritage that spans thousands of years. From its unique cuisine and coffee traditions to vibrant festivals and arts, Ethiopian culture offers a tapestry of experiences that connect people across generations and borders.
            </p>
            <p className="text-gray-700 mb-6">
              Our mission is to help preserve these traditions by making authentic Ethiopian products accessible worldwide while supporting local producers and artisans.
            </p>
            <Link to="/about">
              <Button className="bg-habesha-coffee hover:bg-habesha-pottery text-white">
                Learn About Our Mission
              </Button>
            </Link>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-square md:aspect-auto md:h-[400px] overflow-hidden rounded-lg shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1603190287605-e6ade32fa852?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Ethiopian Coffee Ceremony" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CulturalHighlight;
