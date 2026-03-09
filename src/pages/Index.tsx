import Hero from "@/components/Hero";
import About from "@/components/About";
import Philosophy from "@/components/Philosophy";
import ProductPhilosophy from "@/components/ProductPhilosophy";
import WhoItsFor from "@/components/WhoItsFor";
import Waitlist from "@/components/Waitlist";
import FoundersNote from "@/components/FoundersNote";
import BrandStory from "@/components/BrandStory";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Philosophy />
      <ProductPhilosophy />
      <WhoItsFor />
      <Waitlist />
      <FoundersNote />
      <BrandStory />
      <Footer />
    </div>
  );
};

export default Index;
