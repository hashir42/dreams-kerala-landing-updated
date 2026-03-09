import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const timelineSteps = [
  {
    text: "Dreams was born from a simple thought: everyday stationery should push you forward, not hold you back. In Kerala, we saw students, young founders, and builders working hard with tools that didn't match their ambition. So we created something better.",
    align: "right" as const
  },
  {
    text: "Dreams focuses on clean design, strong quality, and layouts that keep you clear and organised. No noise, no clutter — just tools made for real progress.",
    align: "left" as const
  },
  {
    text: "Every page is shaped for people who plan, build, restart, and keep going. From late-night study sessions to new business ideas, Dreams stays with you in all the small, consistent steps that lead to bigger wins.",
    align: "right" as const
  },
  {
    text: "Rooted in Kerala and built with purpose, Dreams is stationery that grows with you — and dreams with you.",
    align: "left" as const,
    highlight: true
  }
];

const BrandStory = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 
          ref={titleRef}
          className={`text-4xl md:text-5xl font-bold mb-16 text-center reveal-fade-up ${titleVisible ? 'visible' : ''}`}
        >
          Brand Story
        </h2>
        <div className="relative">
          {/* Timeline connector line with animated dots */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary/20 hidden md:block" />
          
          <div className="space-y-12">
            {timelineSteps.map((step, index) => {
              const { ref, isVisible } = useScrollReveal({ delay: index * 200 });
              const slideClass = step.align === 'right' ? 'reveal-slide-right' : 'reveal-slide-left';
              
              return (
                <div key={index} className="relative">
                  {/* Animated dot for each timeline step */}
                  <div 
                    className={`absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-primary hidden md:block ${isVisible ? 'scale-100' : 'scale-0'}`}
                    style={{ 
                      top: '50%',
                      marginTop: '-0.5rem',
                      transition: 'transform 900ms ease-out',
                      transitionDelay: `${index * 200 + 100}ms`
                    }}
                  />
                  <div 
                    ref={ref}
                    className={`bg-card p-8 rounded-lg border-2 ${
                      step.highlight ? 'border-primary' : 'border-border'
                    } ${
                      step.align === 'right' ? 'md:mr-auto' : 'md:ml-auto'
                    } md:w-5/6 hover-lift-card ${slideClass} ${isVisible ? 'visible' : ''}`}
                  >
                    <p className={`text-lg leading-relaxed ${
                      step.highlight ? 'font-semibold text-foreground' : 'text-foreground/90'
                    }`}>
                      {step.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
