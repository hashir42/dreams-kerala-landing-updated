import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useScrollReveal, useParallax } from "@/hooks/use-scroll-reveal";

const Hero = () => {
  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
  };

  const { ref: headlineRef, isVisible: headlineVisible } = useScrollReveal({ delay: 160 });
  const { ref: subheadlineRef, isVisible: subheadlineVisible } = useScrollReveal({ delay: 380 });
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollReveal({ delay: 540 });
  const parallaxOffset = useParallax();

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      {/* Subtle parallax background */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-background to-secondary/30"
        style={{ transform: `translateY(${Math.min(parallaxOffset, 12)}px)` }}
      />
      
      <div className="relative max-w-5xl mx-auto text-center">
        <h1 
          ref={headlineRef}
          className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight leading-tight reveal-scale ${headlineVisible ? 'visible' : ''}`}
        >
          Dreams Stationary —<br />
          <span className="text-primary">Stationery That Dreams With You.</span>
        </h1>
        <p 
          ref={subheadlineRef}
          className={`text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed font-medium reveal-fade-up ${subheadlineVisible ? 'visible' : ''}`}
        >
          Write. Made for people who plan, build, and chase something bigger than where they started. 
          Simple tools, rooted in Kerala, designed to stay with you through the work, the wins, 
          and the quiet days in between.
        </p>
        <div ref={ctaRef}>
          <Button 
            size="lg" 
            onClick={scrollToWaitlist}
            className={`text-lg px-8 py-6 rounded-full hover-lift ${ctaVisible ? 'hero-cta-bounce' : 'opacity-0'}`}
          >
            Join the Waitlist
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
