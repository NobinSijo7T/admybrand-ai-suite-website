import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: 29,
    description: "Perfect for small businesses getting started with AI marketing",
    popular: false,
    features: [
      "Up to 5,000 contacts",
      "Basic AI optimization",
      "3 marketing channels",
      "Email support",
      "Standard analytics",
      "A/B testing (2 variants)"
    ]
  },
  {
    name: "Professional",
    price: 99,
    description: "Advanced features for growing teams and scaling campaigns",
    popular: true,
    features: [
      "Up to 50,000 contacts",
      "Advanced AI optimization",
      "12+ marketing channels",
      "Priority support",
      "Advanced analytics & insights",
      "A/B testing (unlimited)",
      "Custom integrations",
      "ROI prediction engine"
    ]
  },
  {
    name: "Enterprise",
    price: null,
    description: "Custom solutions for large organizations with dedicated support",
    popular: false,
    features: [
      "Unlimited contacts",
      "Custom AI models",
      "All marketing channels",
      "Dedicated success manager",
      "Custom analytics & reporting",
      "White-label options",
      "API access",
      "SLA guarantee"
    ]
  }
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-display font-eudoxus font-bold text-foreground mb-4">
            Choose Your{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Growth Plan
            </span>
          </h2>
          <p className="text-body-lg font-jakarta text-foreground/80 max-w-2xl mx-auto">
            Start free and scale as you grow. All plans include our core AI features 
            with 14-day free trial and no setup fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              variant="pricing"
              className={`relative animate-slide-up group cursor-pointer transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-2xl ${
                plan.popular 
                  ? 'border-primary/50 shadow-glow scale-105 hover:scale-110' 
                  : 'hover:scale-105 hover:border-primary/30'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-primary text-primary-foreground px-4 py-1 font-jakarta font-semibold group-hover:scale-110 transition-transform duration-300">
                    <Star size={14} className="mr-1 group-hover:rotate-12 transition-transform duration-300" />
                    Most Popular
                  </Badge>
                </div>
              )}

              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 rounded-lg transition-opacity duration-500 pointer-events-none"></div>
              
              {/* Animated border */}
              <div className="absolute inset-0 rounded-lg border border-primary/0 group-hover:border-primary/30 transition-colors duration-500 pointer-events-none"></div>

              <CardHeader className="text-center pb-8 group-hover:pb-6 transition-all duration-300">
                <CardTitle className="text-2xl font-eudoxus font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-foreground/70 font-jakarta mb-4 group-hover:text-foreground/90 transition-colors duration-300">
                  {plan.description}
                </CardDescription>
                
                <div className="mb-4 group-hover:scale-105 transition-transform duration-300">
                  {plan.price ? (
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-jakarta font-bold text-foreground group-hover:bg-gradient-primary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                        ${plan.price}
                      </span>
                      <span className="text-foreground/60 font-jakarta ml-1 group-hover:text-foreground/80 transition-colors duration-300">
                        /month
                      </span>
                    </div>
                  ) : (
                    <div className="text-3xl font-jakarta font-bold text-foreground group-hover:bg-gradient-primary group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                      Custom Pricing
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pb-8 group-hover:pb-6 transition-all duration-300">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3 group-hover:translate-x-1 transition-transform duration-300" style={{ transitionDelay: `${featureIndex * 50}ms` }}>
                      <Check size={16} className="text-accent mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                      <span className="font-jakarta text-foreground/80 text-sm group-hover:text-foreground transition-colors duration-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="group-hover:pt-2 transition-all duration-300">
                <Button 
                  variant={plan.popular ? "hero" : "outline"} 
                  size="lg" 
                  className="w-full group-hover:scale-105 transition-transform duration-300"
                >
                  {plan.price ? "Start Free Trial" : "Contact Sales"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Bottom Features */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '600ms' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center group cursor-pointer hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-3 group-hover:shadow-glow transition-shadow duration-300">
                <Check size={20} className="text-white group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 className="font-eudoxus font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">14-Day Free Trial</h4>
              <p className="text-sm text-foreground/70 font-jakarta group-hover:text-foreground/90 transition-colors duration-300">No credit card required</p>
            </div>
            
            <div className="text-center group cursor-pointer hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-3 group-hover:shadow-glow transition-shadow duration-300">
                <Check size={20} className="text-white group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 className="font-eudoxus font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">Cancel Anytime</h4>
              <p className="text-sm text-foreground/70 font-jakarta group-hover:text-foreground/90 transition-colors duration-300">No long-term contracts</p>
            </div>
            
            <div className="text-center group cursor-pointer hover:scale-105 transition-transform duration-300">
              <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-3 group-hover:shadow-glow transition-shadow duration-300">
                <Check size={20} className="text-white group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h4 className="font-eudoxus font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-300">Migration Support</h4>
              <p className="text-sm text-foreground/70 font-jakarta group-hover:text-foreground/90 transition-colors duration-300">Free setup assistance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;