import { useState, useRef } from "react";
import { ChevronDown, Mail, Send, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How quickly can I see results with ADmyBRAND AI Suite?",
    answer: "Most users see initial optimization results within 24-48 hours. Significant improvements in conversion rates and ROI typically occur within the first 2 weeks as our AI learns your audience patterns."
  },
  {
    question: "What marketing channels does the platform support?",
    answer: "We support 12+ marketing channels including email marketing, social media advertising (Facebook, Instagram, LinkedIn, Twitter), Google Ads, content marketing, SMS, push notifications, and programmatic display advertising."
  },
  {
    question: "Is my data secure with ADmyBRAND AI Suite?",
    answer: "Absolutely. We use enterprise-grade encryption, SOC 2 Type II compliance, and GDPR compliance. Your data is never shared with third parties and remains completely under your control with options for data export or deletion."
  },
  {
    question: "Can I integrate with my existing marketing tools?",
    answer: "Yes! We have native integrations with 200+ popular tools including HubSpot, Salesforce, Marketo, Zapier, Google Analytics, Facebook Business Manager, and most major CRM and email platforms."
  },
  {
    question: "Do I need technical knowledge to use the platform?",
    answer: "Not at all. Our AI-powered platform is designed for marketers, not developers. Setup takes less than 15 minutes, and our intuitive interface requires no coding or technical expertise."
  },
  {
    question: "What happens if I exceed my contact limits?",
    answer: "You'll receive notifications when approaching your limit. You can easily upgrade your plan at any time, or we'll provide options to manage your contact list effectively without losing any data."
  },
  {
    question: "Is there a long-term contract requirement?",
    answer: "No long-term contracts required. All plans are month-to-month with the ability to cancel anytime. We also offer annual billing discounts for those who prefer yearly commitments."
  },
  {
    question: "How does the AI optimization actually work?",
    answer: "Our AI analyzes hundreds of data points including user behavior, engagement patterns, timing, content preferences, and conversion signals to automatically optimize campaigns in real-time for maximum performance."
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const contentRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      setEmail("");
    }, 1500);
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-display font-eudoxus font-bold text-foreground mb-4">
            Frequently Asked{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-body-lg font-jakarta text-foreground/80 max-w-2xl mx-auto">
            Get answers to common questions about ADmyBRAND AI Suite. 
            Can't find what you're looking for? Contact our support team.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="animate-slide-up border border-white/10 rounded-lg overflow-hidden backdrop-blur-sm"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <button
                className="w-full text-left bg-white/5 p-6 hover:bg-white/10 transition-all duration-300 group"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-eudoxus font-semibold text-foreground pr-4 group-hover:text-primary transition-colors duration-300">
                    {faq.question}
                  </h3>
                  <div className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <ChevronDown 
                      size={20} 
                      className={`text-foreground/60 group-hover:text-primary transition-all duration-300 ${
                        openIndex === index ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </div>
                </div>
              </button>
              
              <div 
                className={`bg-white/5 border-t border-white/10 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 pt-4">
                  <p className="font-jakarta text-foreground/80 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Subscription */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.div 
            className="bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 max-w-2xl mx-auto backdrop-blur-sm relative overflow-hidden cursor-pointer perspective-1000"
            whileHover={{ 
              rotateX: 5,
              rotateY: -5,
              scale: 1.02,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Animated background elements */}
            <motion.div
              className="absolute top-0 left-0 w-full h-full opacity-10"
              animate={{
                background: [
                  "radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)",
                  "radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)",
                  "radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            
            {/* Light effects overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-purple-500/5 opacity-0"
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
            
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 rounded-2xl opacity-0"
              whileHover={{ 
                opacity: 1,
                boxShadow: "0 0 40px rgba(139, 92, 246, 0.3), 0 0 80px rgba(168, 85, 247, 0.2)"
              }}
              transition={{ duration: 0.3 }}
            />
            
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
             
              
              <h3 className="font-eudoxus font-bold text-2xl text-foreground mb-3">
                Stay Updated with{" "}
                <span className="bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                  AI Marketing Insights
                </span>
              </h3>
              
              <p className="font-jakarta text-foreground/70 mb-8 max-w-md mx-auto">
                Get the latest AI marketing trends, tips, and exclusive content delivered to your inbox.
              </p>

              <AnimatePresence mode="wait">
                {!isSubscribed ? (
                  <motion.form
                    key="subscribe-form"
                    onSubmit={handleSubscribe}
                    className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="flex-1">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder-foreground/50 font-jakarta focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </div>
                    
                    <motion.button
                      type="submit"
                      disabled={isLoading || !email}
                      className="px-6 py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-jakarta font-semibold rounded-lg hover:from-violet-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <AnimatePresence mode="wait">
                        {isLoading ? (
                          <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"
                          />
                        ) : (
                          <motion.div
                            key="send"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-2"
                          >
                            <Send size={16} />
                            Subscribe
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                  >
                    <motion.div
                      className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    >
                      <CheckCircle size={28} className="text-white" />
                    </motion.div>
                    <h4 className="font-eudoxus font-bold text-xl text-foreground mb-2">
                      Successfully Subscribed!
                    </h4>
                    <p className="font-jakarta text-foreground/70">
                      Welcome to the ADmyBRAND community. Check your inbox for confirmation.
                    </p>
                    <motion.button
                      onClick={() => setIsSubscribed(false)}
                      className="mt-4 px-4 py-2 text-violet-400 hover:text-violet-300 font-jakarta font-medium transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Subscribe Another Email
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;