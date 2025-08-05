import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Import feature icons
import aiBrainIcon from "@/assets/feature-ai-brain.jpg";
import automationIcon from "@/assets/feature-automation.jpg";
import analyticsIcon from "@/assets/feature-analytics.jpg";
import targetingIcon from "@/assets/feature-targeting.jpg";
import testingIcon from "@/assets/feature-testing.jpg";
import predictionIcon from "@/assets/feature-prediction.jpg";

const features = [
  {
    title: "AI Campaign Optimization",
    description: "Autonomous algorithms continuously optimize your campaigns for maximum performance and ROI.",
    icon: aiBrainIcon,
    stats: "98% automation rate"
  },
  {
    title: "Multi-Channel Automation",
    description: "Seamlessly orchestrate campaigns across email, social, paid ads, and content marketing.",
    icon: automationIcon,
    stats: "12+ channels"
  },
  {
    title: "Real-Time Analytics",
    description: "Advanced dashboard with predictive insights and actionable recommendations.",
    icon: analyticsIcon,
    stats: "Live data processing"
  },
  {
    title: "Smart Audience Targeting",
    description: "AI-powered segmentation identifies high-value prospects with precision accuracy.",
    icon: targetingIcon,
    stats: "95% accuracy"
  },
  {
    title: "A/B Testing Suite",
    description: "Automated testing optimizes every element for maximum conversion rates.",
    icon: testingIcon,
    stats: "5.2x conversion lift"
  },
  {
    title: "ROI Prediction Engine",
    description: "Machine learning forecasts campaign performance and budget allocation.",
    icon: predictionIcon,
    stats: "92% prediction accuracy"
  }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-primary rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-secondary rounded-full blur-lg"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-display font-eudoxus font-bold text-foreground mb-4">
            Powerful Features for{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Modern Marketing
            </span>
          </h2>
          <p className="text-body-lg font-jakarta text-foreground/80 max-w-3xl mx-auto">
            Transform your marketing with AI-powered automation that delivers measurable results. 
            Join thousands of teams already revolutionizing their growth.
          </p>
        </div>

        {/* Even Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              variant="feature" 
              className="group animate-slide-up hover:scale-[1.02] transition-all duration-300 ease-out cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 ease-out">
                    <img 
                      src={feature.icon} 
                      alt={feature.title}
                      className="w-12 h-12 object-cover rounded-lg group-hover:brightness-110 transition-all duration-300"
                    />
                  </div>
                  <div className="text-xs font-jakarta font-medium text-accent bg-accent/10 px-2 py-1 rounded-full border border-accent/20 group-hover:bg-accent/20 group-hover:scale-105 transition-all duration-300">
                    {feature.stats}
                  </div>
                </div>
                <CardTitle className="text-xl font-eudoxus font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                <CardDescription className="text-foreground/70 font-jakarta leading-relaxed group-hover:text-foreground/90 transition-colors duration-300">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '600ms' }}>
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-6 py-3 backdrop-blur-glass">
            <div className="w-2 h-2 bg-accent rounded-full animate-glow-pulse"></div>
            <span className="font-jakarta font-medium text-foreground/90">
              See all features in action
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;