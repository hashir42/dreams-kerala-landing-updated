import { Mail, MapPin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-bold mb-6">Dreams Stationary</h3>
            <p className="text-primary-foreground/90 leading-relaxed mb-6">
              Stationery that dreams with you. Simple tools, rooted in Kerala, 
              designed for people who plan, build, and chase something bigger.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <a 
                href="mailto:contact@dreamsstationary.com" 
                className="flex items-center gap-3 hover:text-primary-foreground/80 transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>contact@dreamsstationary.com</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5" />
                <span>Kerala, India</span>
              </div>
              <a 
                href="https://instagram.com/dreamsstationary" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-primary-foreground/80 transition-colors"
              >
                <Instagram className="w-5 h-5" />
                <span>@dreamsstationary</span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/80">
            © {new Date().getFullYear()} Dreams Stationary. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
