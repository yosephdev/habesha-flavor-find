import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Helmet } from "react-helmet";

const Donate = () => {
  const [donationAmount, setDonationAmount] = useState("25");
  const [customAmount, setCustomAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real implementation, this would connect to a payment processor
    const finalAmount = donationAmount === "custom" ? customAmount : donationAmount;
    alert(`Thank you for your donation of $${finalAmount}! We appreciate your support.`);
  };

  return (
    <>
      <Helmet>
        <title>Support Our Mission - HabeshaFlavorFind</title>
        <meta name="description" content="Support our mission to connect people with authentic Ethiopian products and preserve cultural traditions. Your donation makes a difference." />
      </Helmet>
      
      <div className="flex flex-col min-h-screen">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <div className="relative py-16 md:py-24 bg-cover bg-center" 
               style={{ backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), url('/images/habesha-culture.png')" }}>
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Support Our Mission</h1>
                <div className="w-20 h-1 bg-habesha-amber mx-auto mb-6"></div>
                <p className="text-xl text-white mb-4">
                  Help us preserve Ethiopian cultural heritage and connect people with authentic products.
                </p>
              </div>
            </div>
          </div>
          
          {/* Donation Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Donation Form */}
                <div>
                  <Card>
                    <CardContent className="p-6">
                      <h2 className="text-2xl font-bold mb-6">Make a Donation</h2>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                          <Label>Select Donation Amount</Label>
                          <RadioGroup 
                            value={donationAmount} 
                            onValueChange={setDonationAmount}
                            className="flex flex-wrap gap-3"
                          >
                            {["10", "25", "50", "100", "custom"].map((amount) => (
                              <div key={amount} className="flex items-center">
                                <RadioGroupItem 
                                  value={amount} 
                                  id={`amount-${amount}`}
                                  className="peer sr-only"
                                />
                                <Label
                                  htmlFor={`amount-${amount}`}
                                  className="flex px-4 py-2 bg-white border border-gray-200 rounded-md cursor-pointer peer-focus:border-habesha-amber peer-focus:ring-1 peer-focus:ring-habesha-amber peer-data-[state=checked]:border-habesha-terracotta peer-data-[state=checked]:bg-habesha-terracotta/10"
                                >
                                  {amount === "custom" ? "Custom" : `$${amount}`}
                                </Label>
                              </div>
                            ))}
                          </RadioGroup>
                          
                          {donationAmount === "custom" && (
                            <div className="mt-3">
                              <Label htmlFor="custom-amount">Enter Amount</Label>
                              <div className="relative mt-1">
                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                                <Input 
                                  id="custom-amount"
                                  type="number" 
                                  min="1" 
                                  step="1"
                                  placeholder="Amount" 
                                  value={customAmount}
                                  onChange={(e) => setCustomAmount(e.target.value)}
                                  className="pl-8"
                                  required={donationAmount === "custom"}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                        
                        <div>
                          <Label htmlFor="name">Your Name</Label>
                          <Input 
                            id="name"
                            type="text" 
                            placeholder="Enter your name" 
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1"
                            required
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="email">Your Email</Label>
                          <Input 
                            id="email"
                            type="email" 
                            placeholder="Enter your email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1"
                            required
                          />
                        </div>
                        
                        <div>
                          <Label htmlFor="message">Message (Optional)</Label>
                          <Textarea 
                            id="message"
                            placeholder="Share why you're supporting our mission" 
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="mt-1"
                            rows={4}
                          />
                        </div>
                        
                        <Button type="submit" className="w-full bg-habesha-terracotta hover:bg-habesha-berbere text-white py-6 text-lg">
                          Complete Donation
                        </Button>
                        
                        <p className="text-xs text-gray-500 text-center">
                          Secure payment processing. Your financial information is never stored on our servers.
                        </p>
                      </form>
                    </CardContent>
                  </Card>
                </div>
                
                {/* Impact Information */}
                <div>
                  <h2 className="text-2xl font-bold mb-6">Your Impact</h2>
                  <div className="space-y-6">
                    <div className="bg-habesha-injera p-6 rounded-lg">
                      <h3 className="text-xl font-semibold mb-3">How Your Donation Helps</h3>
                      <ul className="space-y-3">
                        <li className="flex items-start">
                          <span className="text-habesha-terracotta mr-2">✓</span>
                          <span>Preserve Ethiopian culinary traditions through recipe documentation and tutorials</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-habesha-terracotta mr-2">✓</span>
                          <span>Support Ethiopian producers and artisans by promoting their products</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-habesha-terracotta mr-2">✓</span>
                          <span>Create educational content about Ethiopian culture and heritage</span>
                        </li>
                        <li className="flex items-start">
                          <span className="text-habesha-terracotta mr-2">✓</span>
                          <span>Develop community resources for Ethiopians living abroad</span>
                        </li>
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-semibold mb-3">Donation Breakdown</h3>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-1">
                            <span>Content Creation</span>
                            <span>40%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-habesha-terracotta h-2.5 rounded-full" style={{ width: "40%" }}></div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between mb-1">
                            <span>Community Support</span>
                            <span>30%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-habesha-terracotta h-2.5 rounded-full" style={{ width: "30%" }}></div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between mb-1">
                            <span>Website Maintenance</span>
                            <span>20%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-habesha-terracotta h-2.5 rounded-full" style={{ width: "20%" }}></div>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex justify-between mb-1">
                            <span>Producer Support</span>
                            <span>10%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-habesha-terracotta h-2.5 rounded-full" style={{ width: "10%" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white border border-gray-200 p-6 rounded-lg">
                      <h3 className="text-xl font-semibold mb-3">Testimonial</h3>
                      <blockquote className="italic text-gray-700">
                        "HabeshaFlavorFind has been essential in helping me maintain my connection to Ethiopian culture while living abroad. Their resources have helped me introduce my children to our culinary heritage."
                      </blockquote>
                      <p className="mt-3 text-right font-medium">— Selam T., Swedish-Ethiopian</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          
          {/* Why Donate Section */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Why Your Support Matters</h2>
                <p className="text-lg text-gray-700">
                  Habesha Flavor Find is more than a website; it's a community-driven project dedicated to preserving and sharing the rich culinary traditions of Ethiopia and Eritrea. Your contribution directly fuels our mission.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-habesha-amber/20 text-habesha-amber flex items-center justify-center mr-4 mt-1">
                      <span>&#10003;</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Expand Our Directory</h4>
                      <p className="text-gray-600">Help us map more Habesha restaurants and grocers worldwide, making it easier for everyone to find a taste of home.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-habesha-amber/20 text-habesha-amber flex items-center justify-center mr-4 mt-1">
                      <span>&#10003;</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Create Rich Content</h4>
                      <p className="text-gray-600">Support the creation of in-depth articles, recipes, and cultural guides that celebrate the diversity of Habesha cuisine.</p>
                    </div>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded-full bg-habesha-amber/20 text-habesha-amber flex items-center justify-center mr-4 mt-1">
                      <span>&#10003;</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">Support Local Artisans</h4>
                      <p className="text-gray-600">Enable us to feature and promote small-scale Ethiopian and Eritrean producers of spices, coffee, and traditional crafts.</p>
                    </div>
                  </li>
                </ul>
                <p className="text-gray-700">
                  Every donation, no matter the size, makes a significant impact. Thank you for being a vital part of our community.
                </p>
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

export default Donate;
