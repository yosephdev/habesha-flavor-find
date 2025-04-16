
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
          <div className="relative py-16 md:py-24 bg-habesha-injera">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Story</h1>
                <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
                <p className="text-xl text-gray-700">
                  Connecting people with authentic Ethiopian flavors and traditions worldwide.
                </p>
              </div>
            </div>
          </div>
          
          {/* Mission Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <img 
                    src="https://images.unsplash.com/photo-1541532713592-79a0317b6b77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1949&q=80" 
                    alt="Ethiopian Market" 
                    className="rounded-lg shadow-xl w-full h-auto"
                  />
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                  <div className="w-16 h-1 bg-habesha-amber mb-6"></div>
                  <p className="text-gray-700 mb-4">
                    HabeshaFlavorFind was born out of a passion for Ethiopian cuisine and culture, and a desire to make authentic products accessible to Ethiopians and Eritreans living abroad, as well as to anyone who appreciates the rich culinary traditions of Ethiopia.
                  </p>
                  <p className="text-gray-700 mb-4">
                    Our platform serves as a bridge connecting people with trusted retailers worldwide who provide genuine Ethiopian products, from essential spices like berbere and mitmita to cultural items that keep traditions alive.
                  </p>
                  <p className="text-gray-700">
                    Beyond just connecting consumers with products, we're building a community that celebrates and preserves Ethiopian heritage through recipes, cultural insights, and shared experiences.
                  </p>
                </div>
              </div>
            </div>
          </section>
          
          {/* Values Section */}
          <section className="py-16 bg-habesha-coffee text-white">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">Our Values</h2>
                <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🌍</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Authenticity</h3>
                  <p>
                    We are committed to showcasing genuine Ethiopian products and traditions, preserving the cultural integrity that makes Ethiopian cuisine special.
                  </p>
                </div>
                
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🤝</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Community</h3>
                  <p>
                    We believe in fostering connections among Ethiopians living abroad and enthusiasts of Ethiopian culture worldwide.
                  </p>
                </div>
                
                <div className="text-center p-6">
                  <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🌱</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Sustainability</h3>
                  <p>
                    We prioritize partnerships with retailers who support ethical sourcing and fair trade practices with Ethiopian producers.
                  </p>
                </div>
              </div>
            </div>
          </section>
          
          {/* Team Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">The Team Behind HabeshaFlavorFind</h2>
                <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
                <p className="max-w-2xl mx-auto text-gray-600">
                  We're a passionate group of Ethiopian food enthusiasts and cultural advocates dedicated to sharing the richness of Ethiopian heritage.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80" 
                      alt="Team Member" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">Makeda Abebe</h3>
                  <p className="text-habesha-terracotta mb-3">Founder & Culinary Director</p>
                  <p className="text-gray-600">
                    Born in Addis Ababa and raised in Stockholm, Makeda brings her passion for Ethiopian cuisine and deep cultural knowledge to every aspect of HabeshaFlavorFind.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1556157382-97eda2f9e2bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                      alt="Team Member" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">Solomon Tesfaye</h3>
                  <p className="text-habesha-terracotta mb-3">Community Relations</p>
                  <p className="text-gray-600">
                    With deep connections throughout the Ethiopian diaspora community, Solomon helps build partnerships with retailers and cultural organizations worldwide.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-48 h-48 rounded-full overflow-hidden mx-auto mb-4">
                    <img 
                      src="https://images.unsplash.com/photo-1623605931891-d5b95ee98459?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                      alt="Team Member" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">Tigist Haile</h3>
                  <p className="text-habesha-terracotta mb-3">Content Creator</p>
                  <p className="text-gray-600">
                    A food writer and recipe developer, Tigist ensures all our cultural content and recipes are authentic and accessible to cooks of all skill levels.
                  </p>
                </div>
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
