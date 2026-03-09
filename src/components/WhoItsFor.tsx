import { GraduationCap, Lightbulb, Users, Brain, Calendar } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const audiences = [
  {
    icon: GraduationCap,
    title: "For Students",
    description: "Building habits, preparing, creating structure"
  },
  {
    icon: Lightbulb,
    title: "For Young Entrepreneurs",
    description: "Planning, tracking, executing"
  },
  {
    icon: Users,
    title: "For Creators & Freelancers",
    description: "Organising ideas & routines"
  },
  {
    icon: Brain,
    title: "For Disciplined Minds",
    description: "Intentional, calm layouts"
  },
  {
    icon: Calendar,
    title: "For Everyday Doers",
    description: "Simple tools that blend into daily life"
  }
];

const WhoItsFor = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();

  return (
    <section className="py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <h2 
          ref={titleRef}
          className={`text-4xl md:text-5xl font-bold mb-16 text-center reveal-fade-up ${titleVisible ? 'visible' : ''}`}
        >
          Who It's For
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {audiences.map((audience, index) => {
            const Icon = audience.icon;
            const { ref, isVisible } = useScrollReveal({ delay: index * 70 });
            
            return (
              <div 
                key={index}
                ref={ref}
                className={`flex flex-col items-center text-center p-8 rounded-lg bg-card border border-border hover:border-primary/50 hover-lift reveal-pop ${isVisible ? 'visible' : ''}`}
              >
                <div className={`w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 ${isVisible ? 'icon-pulse' : ''}`}>
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{audience.title}</h3>
                <p className="text-foreground/70">{audience.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhoItsFor;
