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
        <title>HabeshaFlavorFind - Your Gateway to Authentic Ethiopian Products</title>
        <meta name="description" content="Discover authentic Ethiopian products, recipes, and cultural resources. HabeshaFlavorFind connects you with the best Ethiopian goods worldwide." />
      </Helmet>
      
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          <Hero />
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
