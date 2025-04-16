
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In a real implementation, this would connect to a newsletter service
    alert(`Thank you for subscribing with ${email}!`);
    setEmail("");
  };

  return (
    <section className="py-12 md:py-16 bg-habesha-terracotta text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Stay Connected to Ethiopian Culture</h2>
          <p className="mb-6">
            Subscribe to our newsletter for the latest recipes, product finds, and cultural insights from Ethiopia.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white/10 border-white/20 placeholder:text-white/70 text-white"
            />
            <Button type="submit" className="bg-white hover:bg-habesha-injera text-habesha-terracotta whitespace-nowrap">
              Subscribe Now
            </Button>
          </form>
          <p className="text-sm mt-4 text-white/80">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
