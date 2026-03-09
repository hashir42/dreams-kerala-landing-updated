import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const About = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal({ delay: 100 });

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 
          ref={titleRef}
          className={`text-4xl md:text-5xl font-bold mb-8 text-center reveal-fade-up ${titleVisible ? 'visible' : ''}`}
        >
          About the Brand
        </h2>
        <div 
          ref={contentRef}
          className={`prose prose-lg max-w-none text-foreground/90 leading-relaxed space-y-6 reveal-slide-left ${contentVisible ? 'visible' : ''}`}
        >
          <p>
            Dreams is a Kerala-born stationery brand built for people who want their everyday tools to match their ambition. 
            It started with a simple idea: the things you write on should push you forward, not slow you down. 
            We create stationery that feels clean, reliable, and ready for real work.
          </p>
          <p>
            Our focus is on clarity. No noise. No over-designed pages. Just thoughtful details that make it easier to plan, 
            study, build, and stay consistent. Every product is designed to feel steady in your hands and strong enough for daily use.
          </p>
          <p>
            Dreams carries the calm and practicality of where it comes from. The brand reflects Kerala's quiet confidence 
            and its belief in doing things with purpose. We're not here to overwhelm you with colours or gimmicks. 
            We're here to make tools that feel familiar, honest, and focused.
          </p>
          <p>
            At the core, Dreams is about progress — one page, one plan, one small step at a time. Whether you're a student 
            preparing for something big or an entrepreneur building from scratch, Dreams is made to travel with you and make 
            the work feel clearer.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
