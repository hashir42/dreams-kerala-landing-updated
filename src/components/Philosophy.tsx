import { Card } from "@/components/ui/card";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const values = [
  {
    title: "Simplicity",
    description: "We keep things clear so you can focus on what matters. Every page and design choice exists for a reason."
  },
  {
    title: "Durability",
    description: "Tools should survive real life. Our products are made to handle daily use without losing their feel or purpose."
  },
  {
    title: "Accessibility",
    description: "Good design shouldn't be expensive. Dreams stays affordable so more people can build with confidence."
  },
  {
    title: "Purpose-Driven Design",
    description: "Everything we make supports real work — studying, planning, building, and staying consistent."
  },
  {
    title: "Quiet Confidence",
    description: "We don't chase loud trends. We believe in steady progress, calm thinking, and intentional design."
  },
  {
    title: "Local Roots",
    description: "Dreams carries the practicality and honesty of Kerala, staying connected to where the brand was born."
  }
];

const Philosophy = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  return (
    <section className="py-24 px-6 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <h2 
          ref={titleRef}
          className={`text-4xl md:text-5xl font-bold mb-16 text-center reveal-fade-up ${titleVisible ? 'visible' : ''}`}
        >
          Brand Philosophy
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const { ref, isVisible } = useScrollReveal({ delay: index * 90 });
            return (
              <Card 
                key={index}
                ref={ref}
                className={`p-8 border-2 border-border bg-card hover-lift-card reveal-fade-up ${isVisible ? 'visible' : ''}`}
              >
                <h3 className="text-2xl font-bold mb-4 text-primary">{value.title}</h3>
                <p className="text-foreground/80 leading-relaxed">{value.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
