import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import BlogHighlights from "@/components/BlogHighlights";
import Newsletter from "@/components/Newsletter";
import DonationCTA from "@/components/DonationCTA";
import CulturalHighlight from "@/components/CulturalHighlight";
import { Helmet } from "react-helmet";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>HabeshaFlavorFind - Your Complete Guide to Ethiopian & Eritrean Culture</title>
        <meta name="description" content="Discover authentic Ethiopian and Eritrean cuisine, find restaurants worldwide, explore cultural traditions, and connect with the rich heritage of the Habesha table. Your comprehensive guide to Habesha culture and flavors." />
      </Helmet>
      
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          <Hero />
          
          {/* Recommendation Section */}
          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mission & Recommendations</h2>
                <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
                <p className="max-w-3xl mx-auto text-lg text-gray-600">
                  Habesha Flavor Find is your comprehensive gateway to authentic Ethiopian and Eritrean cuisine, culture, and community. 
                  We're committed to connecting you with the rich traditions of the Habesha table through curated content, 
                  restaurant directories, and cultural insights.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-habesha-injera rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🍽️</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Discover Authentic Cuisine</h3>
                  <p className="text-gray-600">
                    Explore signature dishes like Doro Wat, learn the art of injera making, and discover the essential spices 
                    that make Ethiopian cuisine unique.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="bg-habesha-injera rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🌍</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Global Restaurant Directory</h3>
                  <p className="text-gray-600">
                    Find authentic Habesha restaurants and grocery stores worldwide. From DC to Dubai, London to Melbourne, 
                    we help you find the taste of home anywhere.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="bg-habesha-injera rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">☕</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Cultural Heritage</h3>
                  <p className="text-gray-600">
                    Learn about the Ethiopian coffee ceremony, celebrate festivals like Timkat, and understand the 
                    cultural significance behind traditional practices.
                  </p>
                </div>
              </div>
            </div>
          </section>
          
          <FeaturedProducts />
          <CulturalHighlight />
          <BlogHighlights />
          <Newsletter />
          <DonationCTA />
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Index;
