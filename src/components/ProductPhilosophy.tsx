import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const principles = [
  {
    title: "Made for Daily Use",
    description: "Every product is designed to survive real routines — bags, desks, classrooms, late nights, and early mornings."
  },
  {
    title: "Designed With Intention",
    description: "Nothing is added just to look fancy. Every detail serves a purpose."
  },
  {
    title: "Clarity First",
    description: "Pages stay clean so your mind can stay clear."
  },
  {
    title: "Honest Materials",
    description: "Natural, durable, long-lasting materials. No shortcuts."
  },
  {
    title: "Consistency Over Hype",
    description: "Made for daily discipline, not trends."
  },
  {
    title: "Built for Builders",
    description: "Students, founders, planners, creators — the people who show up every day."
  },
  {
    title: "Simple Outside, Strong Inside",
    description: "Minimal look, deeply functional inside."
  }
];

const ProductPhilosophy = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <h2 
          ref={titleRef}
          className={`text-4xl md:text-5xl font-bold mb-16 text-center reveal-fade-up ${titleVisible ? 'visible' : ''}`}
        >
          Product Philosophy
        </h2>
        <div className="space-y-12">
          {principles.map((principle, index) => {
            const { ref: itemRef, isVisible: itemVisible } = useScrollReveal({ delay: index * 110 });
            const isLeft = index % 2 === 0;
            
            return (
              <div 
                key={index}
                ref={itemRef}
                className={`flex flex-col md:flex-row gap-6 items-start ${
                  isLeft ? 'md:flex-row reveal-slide-left' : 'md:flex-row-reverse reveal-slide-right'
                } ${itemVisible ? 'visible' : ''}`}
              >
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold mb-3 text-primary flex items-center gap-3">
                    <span className={`w-2 h-2 rounded-full bg-primary ${itemVisible ? 'icon-pulse' : 'opacity-0'}`} />
                    {principle.title}
                  </h3>
                  <p className="text-lg text-foreground/80 leading-relaxed">{principle.description}</p>
                </div>
                <div className="w-full md:w-2 h-2 md:h-auto bg-primary/20 rounded-full md:self-stretch" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductPhilosophy;
