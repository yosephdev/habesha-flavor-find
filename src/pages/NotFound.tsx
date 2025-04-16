import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Helmet } from "react-helmet";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <title>Page Not Found - HabeshaFlavorFind</title>
        <meta name="description" content="The page you are looking for doesn't exist. Return to HabeshaFlavorFind to explore Ethiopian products and culture." />
      </Helmet>
      
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow flex items-center justify-center py-16 bg-habesha-injera bg-opacity-50">
          <div className="text-center px-4 max-w-lg">
            <h1 className="text-7xl font-bold text-habesha-terracotta mb-6">404</h1>
            <h2 className="text-2xl font-semibold mb-4">Oops! Page Not Found</h2>
            <p className="text-gray-600 mb-8">
              The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link to="/">
              <Button className="bg-habesha-coffee hover:bg-habesha-pottery text-white px-6">
                Return to Homepage
              </Button>
            </Link>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default NotFound;
