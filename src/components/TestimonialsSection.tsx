import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import CountUp from "react-countup";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Marketing Director",
    company: "TechFlow Solutions",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=80&h=80&fit=crop&crop=face",
    quote: "ADmyBRAND AI Suite transformed our marketing ROI from 2.1x to 8.4x in just 6 months. The autonomous optimization is incredible.",
    rating: 5
  },
  {
    name: "Michael Rodriguez",
    role: "VP of Growth",
    company: "ScaleUp Dynamics",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
    quote: "The AI predictions are scary accurate. We've saved 40+ hours per week on campaign management while increasing conversions by 340%.",
    rating: 5
  },
  {
    name: "Emily Watson",
    role: "CEO",
    company: "GrowthLab Agency",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
    quote: "Our clients see immediate results. The multi-channel automation has become our competitive advantage in the agency space.",
    rating: 5
  },
  {
    name: "David Kim",
    role: "Marketing Manager",
    company: "InnovateCorp",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
    quote: "Implementation was seamless and results came fast. Customer acquisition costs dropped 60% while maintaining quality leads.",
    rating: 5
  },
  {
    name: "Lisa Thompson",
    role: "Head of Digital",
    company: "FutureForward Inc",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&crop=face",
    quote: "The real-time insights help us make data-driven decisions instantly. Our team productivity has increased dramatically.",
    rating: 5
  }
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (isPaused) {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
        autoPlayRef.current = null;
      }
      return;
    }

    autoPlayRef.current = setInterval(() => {
      nextTestimonial();
    }, 5000);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isPaused]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    if (index === currentIndex) return;
    setCurrentIndex(index);
  };

  return (
    <section ref={sectionRef} id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-40 h-40 bg-gradient-primary rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-gradient-secondary rounded-full blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h2 
            className="text-display font-eudoxus font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Trusted by{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              250K+ Marketers
            </span>
          </motion.h2>
          <motion.p 
            className="text-body-lg font-jakarta text-foreground/80 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            See how teams across the globe are transforming their marketing with AI automation 
            and achieving unprecedented growth.
          </motion.p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="max-w-4xl mx-auto">
          <div 
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Swipe Area - No visible buttons needed */}

            {/* Testimonial Card with Swipe */}
            <motion.div 
              className="mx-8 relative cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.1}
              onDragEnd={(event, info) => {
                const swipeThreshold = 50;
                if (info.offset.x > swipeThreshold) {
                  prevTestimonial();
                } else if (info.offset.x < -swipeThreshold) {
                  nextTestimonial();
                }
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -20 }}
                  transition={{ 
                    duration: 0.6, 
                    ease: [0.4, 0.0, 0.2, 1],
                    staggerChildren: 0.1
                  }}
                >
                  <Card variant="glass" className="hover:shadow-2xl hover:shadow-accent/20">
                    <CardContent className="p-8 text-center">
                      {/* Stars */}
                      <motion.div 
                        className="flex justify-center mb-6"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                      >
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ 
                              duration: 0.3, 
                              delay: 0.3 + (i * 0.1),
                              ease: "easeOut"
                            }}
                          >
                            <Star 
                              size={20} 
                              className="text-accent fill-current hover:scale-110 hover:rotate-12 transition-transform duration-300"
                            />
                          </motion.div>
                        ))}
                      </motion.div>

                      {/* Quote */}
                      <motion.blockquote 
                        className="text-xl font-jakarta text-foreground/90 leading-relaxed mb-8 max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                      >
                        "{testimonials[currentIndex].quote}"
                      </motion.blockquote>

                      {/* Author */}
                      <motion.div 
                        className="flex items-center justify-center space-x-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                      >
                        <motion.img
                          src={testimonials[currentIndex].image}
                          alt={testimonials[currentIndex].name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-white/20 hover:scale-110 hover:border-accent/50 transition-transform duration-300"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.2 }}
                        />
                        <div className="text-left">
                          <motion.div 
                            className="font-jakarta font-bold text-foreground"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.7 }}
                          >
                            {testimonials[currentIndex].name}
                          </motion.div>
                          <motion.div 
                            className="font-jakarta text-foreground/70 text-sm"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.8 }}
                          >
                            {testimonials[currentIndex].role}
                          </motion.div>
                          <motion.div 
                            className="font-jakarta text-foreground/60 text-sm"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.9 }}
                          >
                            {testimonials[currentIndex].company}
                          </motion.div>
                        </div>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentIndex
                    ? 'bg-gradient-primary shadow-glow'
                    : 'bg-white/20 hover:bg-white/30'
                }`}
                onClick={() => goToTestimonial(index)}
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.9 }}
                animate={{
                  scale: index === currentIndex ? 1.25 : 1,
                  opacity: index === currentIndex ? 1 : 0.6
                }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            ))}
          </div>

          {/* Auto-play indicator */}
          <div className="flex justify-center mt-4">
            <div className="flex items-center space-x-2 text-sm text-foreground/60">
              <div className={`w-2 h-2 rounded-full transition-all duration-500 ease-in-out ${isPaused ? 'bg-foreground/30' : 'bg-accent animate-pulse'}`}></div>
              <span className="font-jakarta">
                {isPaused ? 'Paused' : 'Auto-playing'}
              </span>
            </div>
          </div>
        </div>

        {/* Animated Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <motion.div 
            className="text-center group cursor-pointer p-4 rounded-lg hover:bg-white/5"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-3xl font-jakarta font-bold text-foreground mb-2 group-hover:bg-gradient-primary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
              {isVisible ? <CountUp end={250} suffix="K+" duration={2.5} /> : "250K+"}
            </div>
            <div className="text-foreground/70 font-jakarta group-hover:text-foreground/90 transition-colors duration-300">Active Users</div>
          </motion.div>
          <motion.div 
            className="text-center group cursor-pointer p-4 rounded-lg hover:bg-white/5"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-3xl font-jakarta font-bold text-foreground mb-2 group-hover:bg-gradient-primary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
              {isVisible ? <CountUp end={5.2} decimals={1} suffix="x" duration={2.5} /> : "5.2x"}
            </div>
            <div className="text-foreground/70 font-jakarta group-hover:text-foreground/90 transition-colors duration-300">Average ROI Increase</div>
          </motion.div>
          <motion.div 
            className="text-center group cursor-pointer p-4 rounded-lg hover:bg-white/5"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-3xl font-jakarta font-bold text-foreground mb-2 group-hover:bg-gradient-primary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
              {isVisible ? <CountUp end={98} suffix="%" duration={2.5} /> : "98%"}
            </div>
            <div className="text-foreground/70 font-jakarta group-hover:text-foreground/90 transition-colors duration-300">Customer Satisfaction</div>
          </motion.div>
          <motion.div 
            className="text-center group cursor-pointer p-4 rounded-lg hover:bg-white/5"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-3xl font-jakarta font-bold text-foreground mb-2 group-hover:bg-gradient-primary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
              {isVisible ? <CountUp end={40} suffix="+" duration={2.5} /> : "40+"}
            </div>
            <div className="text-foreground/70 font-jakarta group-hover:text-foreground/90 transition-colors duration-300">Hours Saved/Week</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;