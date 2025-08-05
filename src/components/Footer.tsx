import { Button } from "@/components/ui/button";
import { Linkedin, Twitter, Youtube, Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-gradient-to-t from-background to-transparent">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4 lg:justify-start">
              <div className="group cursor-pointer">
                <img 
                  src={logo} 
                  alt="ADmyBRAND Logo" 
                  className="w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 object-contain group-hover:scale-105 group-hover:rotate-1 transition-all duration-500 ease-out"
                />
              </div>
            </div>
            <p className="font-eudoxus text-foreground/70 mb-6 max-w-md">
              Transform your marketing with AI-powered automation. Join 250K+ marketers 
              revolutionizing their growth with intelligent campaign optimization.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3">
              <a 
                href="https://www.linkedin.com/company/admybrand?originalSubdomain=in" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="text-white hover:text-violet-400 hover:bg-violet-400/10 transition-colors">
                  <Linkedin size={20} />
                </Button>
              </a>
              <a 
                href="https://x.com/admybrand?lang=en" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="text-white hover:text-violet-400 hover:bg-violet-400/10 transition-colors">
                  <Twitter size={20} />
                </Button>
              </a>
              <a 
                href="https://www.youtube.com/channel/UCEKgVQ1MeZx3lpyDqGtW30g" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="text-white hover:text-violet-400 hover:bg-violet-400/10 transition-colors">
                  <Youtube size={20} />
                </Button>
              </a>
              <a 
                href="https://www.facebook.com/admybrand/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="text-white hover:text-violet-400 hover:bg-violet-400/10 transition-colors">
                  <Facebook size={20} />
                </Button>
              </a>
              <a 
                href="https://www.instagram.com/admybrand/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="ghost" size="icon" className="text-white hover:text-violet-400 hover:bg-violet-400/10 transition-colors">
                  <Instagram size={20} />
                </Button>
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-eudoxus font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-3">
              <li>
                <a href="#features" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#pricing" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Integrations
                </a>
              </li>
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  API Documentation
                </a>
              </li>
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Changelog
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-eudoxus font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Press Kit
                </a>
              </li>
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Partner Program
                </a>
              </li>
              <li>
                <a href="#contact" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-eudoxus font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Webinars
                </a>
              </li>
              <li>
                <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
                  Community
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="flex items-center space-x-4 group cursor-pointer">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 ease-out">
                <Mail size={24} className="text-white group-hover:text-violet-300 transition-colors duration-300" />
              </div>
              <div>
                <div className="font-eudoxus font-semibold text-foreground group-hover:text-white transition-colors duration-300">Email</div>
                <div className="font-eudoxus text-foreground/70 group-hover:text-foreground/90 transition-colors duration-300">hello@admybrand.ai</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 group cursor-pointer">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 ease-out">
                <Phone size={24} className="text-white group-hover:text-violet-300 transition-colors duration-300" />
              </div>
              <div>
                <div className="font-eudoxus font-semibold text-foreground group-hover:text-white transition-colors duration-300">Phone</div>
                <div className="font-eudoxus text-foreground/70 group-hover:text-foreground/90 transition-colors duration-300">+1 (555) 123-4567</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4 group cursor-pointer">
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 ease-out">
                <MapPin size={24} className="text-white group-hover:text-violet-300 transition-colors duration-300" />
              </div>
              <div>
                <div className="font-eudoxus font-semibold text-foreground group-hover:text-white transition-colors duration-300">Address</div>
                <div className="font-eudoxus text-foreground/70 group-hover:text-foreground/90 transition-colors duration-300">San Francisco, CA</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="font-eudoxus text-foreground/60 text-sm mb-4 md:mb-0">
            © 2025 ADmyBRAND AI Suite. All rights reserved.
          </div>
          
          <div className="flex space-x-6 text-sm">
            <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="font-eudoxus text-foreground/70 hover:text-primary transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;