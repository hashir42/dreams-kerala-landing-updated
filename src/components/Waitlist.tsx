import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const Waitlist = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();
  const { ref, isVisible } = useScrollReveal();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      toast({
        title: "Thank you!",
        description: "We'll update you soon.",
        className: "toast-animate",
        duration: 4000
      });
      setEmail("");
      
      // Auto-reset form after toast duration
      setTimeout(() => {
        setIsSubmitted(false);
      }, 4000);
    }
  };

  return (
    <section id="waitlist" className="py-24 px-6 bg-background">
      <div className="max-w-2xl mx-auto">
        <Card 
          ref={ref}
          className={`p-12 border-2 border-primary/50 bg-card reveal-flip hover-image-scale ${isVisible ? 'visible' : ''}`}
          style={{ boxShadow: isVisible ? '0 12px 40px rgba(0, 157, 148, 0.12)' : 'none' }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">Join the Waitlist</h2>
          <p className="text-lg text-foreground/80 mb-8 text-center leading-relaxed">
            Be the first to know when Dreams launches. Receive early access, product previews, 
            and thoughtful updates as we grow.
          </p>
          
          {isSubmitted ? (
            <div className="text-center py-8" role="status" aria-live="polite">
              <p className="text-2xl font-bold text-primary toast-animate">
                Thank you — we'll update you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 h-12 rounded-full px-6 border-2"
                aria-label="Email address"
              />
              <Button 
                type="submit" 
                size="lg"
                className="rounded-full px-8 hover-lift"
              >
                Notify Me
              </Button>
            </form>
          )}
        </Card>
      </div>
    </section>
  );
};

export default Waitlist;
