import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const FoundersNote = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal({ delay: 150 });

  return (
    <section className="py-24 px-6 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <h2 
          ref={titleRef}
          className={`text-4xl md:text-5xl font-bold mb-16 text-center reveal-fade-up ${titleVisible ? 'visible' : ''}`}
        >
          Founder's Note
        </h2>
        <div 
          ref={contentRef}
          className={`bg-muted/50 rounded-lg p-8 md:p-12 border border-border hover-image-scale reveal-fade-up ${contentVisible ? 'visible' : ''}`}
        >
          <div className="prose prose-lg max-w-none text-foreground/90 leading-relaxed space-y-6">
            <p>
              Dreams started from something simple: I wanted stationery that felt honest, calm, and easy to work with. 
              Nothing loud, nothing complicated, nothing that tries too hard — just tools that help people stay consistent 
              with what they're trying to build.
            </p>
            <p>
              I grew up seeing how much effort students and young entrepreneurs put into their goals, often without the 
              right support or resources. Most of us build our future one page at a time, and the tools we use every day 
              shape how we think and how we work. Dreams was created to make those everyday tools better.
            </p>
            <p>
              This brand isn't about showing off. It's about practicality, clarity, and purpose. It's about giving people 
              something that fits naturally into their routine and helps them take their work seriously. Every product we 
              create carries a bit of where we come from and a lot of what we believe in: steady progress, honest design, 
              and the value of starting small.
            </p>
            <p>
              If Dreams can help someone plan better, think clearer, or stay consistent even on tough days, then the brand 
              is doing its job.
            </p>
            <p className="font-semibold">
              Thank you for being part of this journey.<br />
              There's much more to build.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoundersNote;
