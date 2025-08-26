import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Helmet } from "react-helmet";

const directoryData = {
  "North America": {
    "United States": {
      "Washington D.C. / Northern Virginia": [
        "Enatye (Herndon, VA)",
        "Dama (Arlington, VA)",
        "Birndo (Falls Church, VA)",
        "Dukem (Washington, DC)",
        "Ethiopic Restaurant (Washington, DC)",
        "Meaza (Bailey's Crossroads, VA)",
        "Chercher (Washington, DC)",
        "Tsehay Restaurant (Washington, DC)",
        "Elfegne (Washington, DC)",
      ],
      "Chicago, IL": ["Ethiopian Diamond Restaurant & Bar", "Demera"],
    },
    Canada: {
      "Toronto, ON": [
        "Maida Restaurant & Lounge",
        "Shalom Ethiopian & Eritrean Restaurant",
        "Kera Restaurant",
        "African Palace",
        "Selam Restaurant & Lounge",
      ],
    },
  },
  "Europe & The United Kingdom": {
    "United Kingdom": {
      London: [
        "Mesi's Kitchen",
        "Wolkite Restaurant",
        "Lalibela Restaurant",
      ],
      Manchester: [
        "Habesha Restaurant",
        "Asmara Bella",
        "House of Habesha",
      ],
      Liverpool: [
        "Ge'ez Ethiopian Restaurant",
        "XO Cafe Eritrean & Ethiopian Restaurant",
      ],
    },
    Germany: {
      Berlin: [
        "Savanna",
        "Lalibela Restaurant",
        "Bejte-Ethiopia",
        "Blue Nile Restaurant",
        "Langano",
        "Addis Abeba",
        "TZOM (Eritrean)",
      ],
      Frankfurt: ["Kilimanjaro Restaurant", "Dliet Bistro"],
    },
    France: {
      Paris: [
        "Habesha",
        "Ethiopia",
        "Addis Ethiopia",
        "Le Negus",
        "Adulis Restaurant",
        "La Reine de Saba",
      ],
    },
    Netherlands: {
      Amsterdam: [
        "Abyssinia",
        "Addis Ababa",
        "Semhar",
        "Ethiopisch Restaurant Lalibela",
        "Axum",
      ],
    },
    Italy: {
      Rome: [
        "Asmara Specialità Africane - Cucina Etiopica Eritrea",
      ],
    },
  },
  "The Middle East & Africa": {
    "United Arab Emirates": {
      Dubai: [
        "Al Habasha Restaurant",
        "Eathiopian Restaurant",
        "Dukem Restaurant",
        "Zagol",
        "Gursha",
        "Bonna Annee",
        "Africana Home Restaurant",
      ],
    },
    Israel: {
      "Tel Aviv": ["Eri Ethio Restaurant", "Balinjera"],
    },
    "South Africa": {
      Johannesburg: [
        "Habesha (Maboneng)",
        "Abbyssinia Ethiopian Restaurant",
        "Little Addis Cafe",
      ],
      "Cape Town": ["Addis in Cape", "Little Ethiopia"],
    },
    Kenya: {
      Nairobi: [
        "Abyssinia Ethiopian Restaurant",
        "Awash Ethiopian Restaurant",
        "Asmara Restaurant",
      ],
    },
    Senegal: {
      "Saly": ["Le Menelik Restaurant"],
    },
  },
  "Asia & Oceania": {
    Japan: {
      Tokyo: ["Queen Sheba", "Little Ethiopia Yotsugi"],
    },
    "South Korea": {
      Seoul: [
        "Club Zion (Ethiopian)",
        "Bethel African Restaurant (Ethiopian/Eritrean)",
      ],
    },
    Australia: {
      Sydney: [
        "Gursha Ethiopian Restaurant and Cafe",
        "Jambo Jambo African Restaurant",
      ],
      Melbourne: [
        "The Abyssinian",
        "Mesob",
        "Savanna African Restaurant",
      ],
    },
  },
};

const groceryStores = {
  "Online Retailers": ["Habesha Market Place (UK-based, ships globally)"],
  "Physical Stores": [
    "Dedicated Habesha grocery stores are rare in many cities. Check broader 'International' or 'Expat' grocers for items like teff flour.",
  ],
};

const DirectorySection = ({ title, data }: { title: string, data: any }) => (
  <div className="mb-8">
    <h2 className="text-3xl font-bold mb-6 text-center">{title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {Object.entries(data).map(([country, cities]: [string, any]) => (
        <Card key={country}>
          <CardHeader>
            <CardTitle>{country}</CardTitle>
          </CardHeader>
          <CardContent>
            {Object.entries(cities).map(([city, restaurants]: [string, any]) => (
              <div key={city} className="mb-4">
                <h4 className="font-semibold">{city}</h4>
                <ul className="list-disc pl-5 mt-1 text-sm text-gray-700">
                  {restaurants.map((restaurant: string) => <li key={restaurant}>{restaurant}</li>)}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
);

const Products = () => {
  return (
    <>
      <Helmet>
        <title>Global Habesha Culinary Directory - HabeshaFlavorFind</title>
        <meta name="description" content="Find authentic Ethiopian and Eritrean restaurants, cafes, and grocery stores around the world." />
      </Helmet>
      
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <div className="relative py-16 md:py-24 bg-cover bg-center" 
               style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url('/images/restaurant-directory.png')" }}>
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Global Habesha Culinary Directory</h1>
                <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
                <p className="text-xl text-white mb-8">
                  Find authentic Ethiopian and Eritrean restaurants, cafes, and grocery stores near you.
                </p>
              </div>
            </div>
          </div>
          
          {/* Directory Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              {Object.entries(directoryData).map(([region, countries]) => (
                <DirectorySection key={region} title={region} data={countries} />
              ))}

              <div className="mt-16">
                <h2 className="text-3xl font-bold mb-6 text-center">Habesha Grocery & Specialty Stores</h2>
                <div className="max-w-2xl mx-auto">
                  <Card>
                    <CardHeader>
                      <CardTitle>Online Retailers</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc pl-5 text-gray-700">
                        {groceryStores["Online Retailers"].map(store => <li key={store}>{store}</li>)}
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="mt-6">
                    <CardHeader>
                      <CardTitle>Physical Stores</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700">{groceryStores["Physical Stores"][0]}</p>
                    </CardContent>
                  </Card>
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

export default Products;
