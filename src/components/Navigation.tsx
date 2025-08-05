import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import admybrandLogo from "../assets/admybrand_logo.png";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Add a small delay for soothing effect
      setTimeout(() => {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 150);
    }
  };

  return (
    <motion.nav 
      className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 bg-white/10 backdrop-blur-glass border border-white/20 rounded-full shadow-medium transition-all duration-300"
      whileHover={{
        background: "linear-gradient(135deg, rgba(139, 92, 246, 0.9), rgba(67, 56, 202, 0.9))",
        borderColor: "rgba(139, 92, 246, 0.3)",
        boxShadow: "0 25px 50px rgba(139, 92, 246, 0.25)"
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="px-8 py-4">
        <div className="flex items-center justify-between min-w-max">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src={admybrandLogo}
              alt="AdMyBrand Logo"
              className="w-12 h-12 object-contain"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12 ml-16">
            <motion.div
              className="relative"
              onHoverStart={() => setHoveredSection('features')}
              onHoverEnd={() => setHoveredSection(null)}
            >
              <button
                onClick={() => scrollToSection('features')}
                className={`font-eudoxus font-medium transition-all duration-300 relative z-10 ${
                  hoveredSection === 'features' 
                    ? 'text-black font-semibold' 
                    : 'text-foreground hover:text-primary'
                }`}
              >
                Features
              </button>
              {hoveredSection === 'features' && (
                <motion.div
                  className="absolute inset-0 bg-white/90 rounded-lg -z-10 shadow-lg"
                  initial={{ opacity: 0, scale: 0.7, y: 2 }}
                  animate={{ opacity: 1, scale: 1.1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.7, y: 2 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              )}
            </motion.div>
            
            <motion.div
              className="relative"
              onHoverStart={() => setHoveredSection('pricing')}
              onHoverEnd={() => setHoveredSection(null)}
            >
              <button
                onClick={() => scrollToSection('pricing')}
                className={`font-eudoxus font-medium transition-all duration-300 relative z-10 ${
                  hoveredSection === 'pricing' 
                    ? 'text-black font-semibold' 
                    : 'text-foreground hover:text-primary'
                }`}
              >
                Pricing
              </button>
              {hoveredSection === 'pricing' && (
                <motion.div
                  className="absolute inset-0 bg-white/90 rounded-lg -z-10 shadow-lg"
                  initial={{ opacity: 0, scale: 0.7, y: 2 }}
                  animate={{ opacity: 1, scale: 1.1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.7, y: 2 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              )}
            </motion.div>
            
            <motion.div
              className="relative"
              onHoverStart={() => setHoveredSection('testimonials')}
              onHoverEnd={() => setHoveredSection(null)}
            >
              <button
                onClick={() => scrollToSection('testimonials')}
                className={`font-eudoxus font-medium transition-all duration-300 relative z-10 ${
                  hoveredSection === 'testimonials' 
                    ? 'text-black font-semibold' 
                    : 'text-foreground hover:text-primary'
                }`}
              >
                Testimonials
              </button>
              {hoveredSection === 'testimonials' && (
                <motion.div
                  className="absolute inset-0 bg-white/90 rounded-lg -z-10 shadow-lg"
                  initial={{ opacity: 0, scale: 0.7, y: 2 }}
                  animate={{ opacity: 1, scale: 1.1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.7, y: 2 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              )}
            </motion.div>
            
            <motion.div
              className="relative"
              onHoverStart={() => setHoveredSection('contact')}
              onHoverEnd={() => setHoveredSection(null)}
            >
              <button
                onClick={() => scrollToSection('contact')}
                className={`font-eudoxus font-medium transition-all duration-300 relative z-10 ${
                  hoveredSection === 'contact' 
                    ? 'text-black font-semibold' 
                    : 'text-foreground hover:text-primary'
                }`}
              >
                Contact
              </button>
              {hoveredSection === 'contact' && (
                <motion.div
                  className="absolute inset-0 bg-white/90 rounded-lg -z-10 shadow-lg"
                  initial={{ opacity: 0, scale: 0.7, y: 2 }}
                  animate={{ opacity: 1, scale: 1.1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.7, y: 2 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              )}
            </motion.div>
          </div>

          

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10">
            <div className="flex flex-col space-y-4 pt-4">
              <button
                onClick={() => scrollToSection('features')}
                className="font-eudoxus font-medium text-foreground hover:text-primary transition-colors text-left"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="font-eudoxus font-medium text-foreground hover:text-primary transition-colors text-left"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="font-eudoxus font-medium text-foreground hover:text-primary transition-colors text-left"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="font-eudoxus font-medium text-foreground hover:text-primary transition-colors text-left"
              >
                Contact
              </button>
              
            </div>
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navigation;