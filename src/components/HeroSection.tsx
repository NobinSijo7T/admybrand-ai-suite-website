'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import styles from '../styles';
import { slideIn, staggerContainer, textVariant } from '../utils/motion';
import Ballpit from '../components/Ballpit';
import VariableProximity from '../components/VariableProximity';
import logo from '../assets/logo.png';

const Hero = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [showPricingOverlay, setShowPricingOverlay] = useState(false);
  const containerRef = useRef(null);

  return (
    <section className="relative w-full min-h-screen overflow-hidden">
      {/* Ballpit Background with full coverage */}
      <div className="absolute top-0 left-0 w-full h-full">
        <Ballpit
          count={50}
          gravity={0.0}
          friction={0.98}
          wallBounce={0.8}
          followCursor={true}
          colors={['#2E1A47', '#FFFFFF', '#000000']}
          initialForce={30}
          fallDelay={2}
          idleForce={0.2}
          randomness={10.9}
        />
      </div>

      {/* Content Section */}
      <div className={`${styles.yPaddings} sm:pl-16 pl-6 relative flex items-center justify-center min-h-screen`}>
        <motion.div
          className={`${styles.innerWidth2} mx-auto flex flex-col relative z-20`}
        >
          <div className="relative flex flex-col items-center justify-center gap-0 md:pt-32">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center justify-center md:absolute md:top-0 md:left-100 md:transform logo-desktop-position"
              style={{ 
                zIndex: 10,
                '--desktop-top': '-150px',  // Move logo much higher
                '--desktop-left': '-110px'
              } as React.CSSProperties}
            >
              <img 
                src={logo}
                alt="AdMyBrand Logo"
                className="w-[180px] sm:w-[240px] md:w-[300px] lg:w-[380px] xl:w-[450px] h-auto object-contain"
              />
            </motion.div>
            
            {/* Subtitle with VariableProximity Animation */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-center mb-8 sm:mb-12 md:mb-16 md:mt-32"
              ref={containerRef}
            >
              <div className="max-w-2xl sm:max-w-3xl md:max-w-4xl lg:max-w-5xl mx-auto px-4">
                <VariableProximity
                  label="EMPOWERING YOUR BRAND WITH AI-DRIVEN ADVERTISING SOLUTIONS"
                  className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold uppercase tracking-wider cursor-pointer"
                  fromFontVariationSettings="'wght' 100"
                  toFontVariationSettings="'wght' 900"
                  containerRef={containerRef}
                  radius={80}
                  falloff="linear"
                />
              </div>
            </motion.div>
            
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center md:mt-16"
            >
              <motion.button
                onClick={() => setShowPricingOverlay(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-eudoxus font-semibold text-lg rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Start Free Trial
              </motion.button>
              <motion.button
                onClick={() => setShowVideo(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white/30 text-white font-eudoxus font-semibold text-lg rounded-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300"
              >
                Watch Demo
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Video Overlay */}
      <AnimatePresence>
        {showVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowVideo(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowVideo(false)}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 text-2xl font-bold z-10"
              >
                ✕
              </button>
                              <iframe
                  src="https://www.youtube.com/embed/KrJQwGErJCI?autoplay=1&rel=0"
                  title="ADmyBRAND AI Suite Demo"
                  className="w-full h-full rounded-lg"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pricing Overlay */}
      <AnimatePresence>
        {showPricingOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-start sm:items-center justify-center p-2 sm:p-4 overflow-y-auto"
            onClick={() => setShowPricingOverlay(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl backdrop-blur-sm overflow-y-auto max-h-[90vh] my-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowPricingOverlay(false)}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white hover:text-gray-300 text-xl sm:text-2xl font-bold z-10 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300"
              >
                ✕
              </button>

              {/* Header */}
              <div className="p-4 sm:p-8 border-b border-white/10">
                <h2 className="font-eudoxus font-bold text-2xl sm:text-3xl text-white mb-2">Choose Your Plan</h2>
                <p className="font-jakarta text-white/70 text-sm sm:text-base">Select the perfect plan for your business needs</p>
              </div>

              {/* Plans Grid */}
              <div className="p-4 sm:p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                  {/* Starter Plan */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 hover:border-white/20 transition-all duration-300"
                  >
                    <div className="text-center mb-4 sm:mb-6">
                      <h3 className="font-eudoxus font-bold text-lg sm:text-xl text-white mb-2">Starter</h3>
                      <div className="text-2xl sm:text-3xl font-bold text-white mb-2">$29<span className="text-base sm:text-lg text-white/70">/month</span></div>
                      <p className="text-white/70 text-xs sm:text-sm">Perfect for small businesses</p>
                    </div>
                    <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 text-sm sm:text-base">
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        Up to 1,000 contacts
                      </li>
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        Basic AI automation
                      </li>
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        Email support
                      </li>
                    </ul>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2 sm:py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-eudoxus font-semibold text-sm sm:text-base rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300"
                    >
                      Start Free Trial
                    </motion.button>
                  </motion.div>

                  {/* Professional Plan */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-violet-500/20 to-purple-600/20 border border-violet-500/30 rounded-xl p-4 sm:p-6 relative"
                  >
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-violet-500 to-purple-600 text-white px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-semibold">
                      Most Popular
                    </div>
                    <div className="text-center mb-4 sm:mb-6">
                      <h3 className="font-eudoxus font-bold text-lg sm:text-xl text-white mb-2">Professional</h3>
                      <div className="text-2xl sm:text-3xl font-bold text-white mb-2">$99<span className="text-base sm:text-lg text-white/70">/month</span></div>
                      <p className="text-white/70 text-xs sm:text-sm">For growing businesses</p>
                    </div>
                    <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 text-sm sm:text-base">
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        Up to 10,000 contacts
                      </li>
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        Advanced AI features
                      </li>
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        Priority support
                      </li>
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        Custom integrations
                      </li>
                    </ul>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2 sm:py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-eudoxus font-semibold text-sm sm:text-base rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300"
                    >
                      Start Free Trial
                    </motion.button>
                  </motion.div>

                  {/* Enterprise Plan */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 hover:border-white/20 transition-all duration-300"
                  >
                    <div className="text-center mb-4 sm:mb-6">
                      <h3 className="font-eudoxus font-bold text-lg sm:text-xl text-white mb-2">Enterprise</h3>
                      <div className="text-2xl sm:text-3xl font-bold text-white mb-2">$299<span className="text-base sm:text-lg text-white/70">/month</span></div>
                      <p className="text-white/70 text-xs sm:text-sm">For large organizations</p>
                    </div>
                    <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 text-sm sm:text-base">
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        Unlimited contacts
                      </li>
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        Custom AI models
                      </li>
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        24/7 dedicated support
                      </li>
                      <li className="flex items-center text-white/80">
                        <span className="text-green-400 mr-2">✓</span>
                        White-label solution
                      </li>
                    </ul>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2 sm:py-3 bg-gradient-to-r from-violet-500 to-purple-600 text-white font-eudoxus font-semibold text-sm sm:text-base rounded-lg hover:from-violet-600 hover:to-purple-700 transition-all duration-300"
                    >
                      Contact Sales
                    </motion.button>
                  </motion.div>
                </div>

                {/* Bottom CTA */}
                <div className="text-center mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/10">
                  <p className="text-white/70 mb-4 text-sm sm:text-base">All plans include a 14-day free trial. No credit card required.</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowPricingOverlay(false)}
                    className="px-6 sm:px-8 py-2 sm:py-3 border-2 border-white/30 text-white font-eudoxus font-semibold text-sm sm:text-base rounded-lg hover:bg-white/10 hover:border-white/50 transition-all duration-300"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
