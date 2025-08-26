import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { Helmet } from "react-helmet";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us - HabeshaFlavorFind</title>
        <meta name="description" content="Learn about our mission to connect people with authentic Ethiopian products worldwide and preserve Ethiopian culinary traditions." />
      </Helmet>
      
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <div className="relative py-16 md:py-24 bg-cover bg-center bg-no-repeat" 
               style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url('/images/habesha-culture.png')" }}>
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">An Introduction to the Habesha Table: More Than a Meal</h1>
                <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
                <p className="text-xl text-white">
                  Habesha dining is an immersive cultural event, an experience that transcends the mere act of eating.
                </p>
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <p className="text-gray-700 mb-6 text-lg">
                  Understanding this philosophy is central to capturing the essence of the restaurants and cafes the platform will feature. The core of this experience is the deep-rooted tradition of commensality, or communal dining. Meals are typically served on a large, shared platter, often placed in a traditional woven basket table known as a mesob. This practice of sharing food from a single plate fosters a unique sense of unity, togetherness, and connection, encouraging conversation and reinforcing social bonds among family and friends.
                </p>
                <div className="my-12">
                  <img 
                    src="/images/injera-making.png" 
                    alt="Communal Dining on a Mesob" 
                    className="rounded-lg shadow-xl w-full h-auto"
                  />
                </div>
                <p className="text-gray-700 mb-6 text-lg">
                  This communal spirit is intrinsically linked to hospitality, a pillar of Habesha culture. The offering of food and, most notably, coffee is a profound sign of respect, friendship, and community. Successful Habesha restaurants worldwide strive to replicate this warm, welcoming, and communal atmosphere, inviting guests to bask in the ritual of traditional dining. </p>
              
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

export default About;
