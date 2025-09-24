"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ShoppingBag, Star, ArrowRight } from "lucide-react";

const JeansCoverHero = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const textVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  const imageVariants = {
    hidden: {
      opacity: 0,
      scale: 1.1,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 1.2,
        ease: "easeOut",
      },
    },
  };

  const buttonVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.8,
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
      },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        delay: 0.3,
      },
    },
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black">
      {/* Background Image */}
      <motion.div
        className="absolute inset-0"
        variants={imageVariants}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
      >
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wzF4oKKLW6pGNJ2yZZQ98ZbjVU39hu.png"
          alt="Jeans Collection"
          className="w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"
          variants={overlayVariants}
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
        />

        {/* Additional gradient overlay for better text readability */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40"
          variants={overlayVariants}
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
      >
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Brand Text */}
          <motion.div variants={textVariants} className="mb-8">
            <motion.h1
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white mb-4"
              style={{
                fontFamily: "'Bebas Neue', 'Arial Black', sans-serif",
                letterSpacing: "0.1em",
                textShadow: "4px 4px 8px rgba(0,0,0,0.8)",
              }}
              whileHover={{
                scale: 1.02,
                textShadow: "6px 6px 12px rgba(0,0,0,0.9)",
                transition: { duration: 0.3 },
              }}
            >
              GANG STORE
            </motion.h1>
          </motion.div>

          {/* Subtitle */}
          <motion.div variants={textVariants} className="mb-12">
            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-white/90 mb-4"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                letterSpacing: "0.05em",
              }}
            >
              PREMIUM JEANS COLLECTION
            </motion.h2>
            <motion.p
              className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed"
              variants={textVariants}
            >
              Découvrez notre collection exclusive de jeans streetwear. Style
              urbain, qualité premium, confort absolu.
            </motion.p>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={textVariants}
            className="flex justify-center items-center gap-8 mb-12 flex-wrap"
          >
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + i * 0.1 }}
                  >
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  </motion.div>
                ))}
              </div>
              <p className="text-white/80 text-sm">4.9/5 Rating</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-white">50K+</p>
              <p className="text-white/80 text-sm">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-white">100+</p>
              <p className="text-white/80 text-sm">Styles Available</p>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={buttonVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              className="group bg-white text-black px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 shadow-2xl hover:shadow-white/20 transition-all duration-300"
            >
              <ShoppingBag className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
              SHOP NOW
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>

            <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              className="group border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black transition-all duration-300"
            >
              VIEW COLLECTION
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8 }}
          >
            <motion.div
              className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
              animate={{
                borderColor: [
                  "rgba(255,255,255,0.5)",
                  "rgba(255,255,255,1)",
                  "rgba(255,255,255,0.5)",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <motion.div
                className="w-1 h-3 bg-white rounded-full mt-2"
                animate={{ y: [0, 12, 0] }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
            <p className="text-white/60 text-sm mt-2 font-medium">SCROLL</p>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 border border-white/20 rounded-full"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="absolute bottom-32 right-16 w-16 h-16 border border-white/20 rounded-full"
        animate={{
          y: [0, 20, 0],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 6,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      {/* Animated Lines */}
      <motion.div
        className="absolute top-1/4 left-0 w-32 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        animate={{
          x: [-100, window.innerWidth + 100],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
    </div>
  );
};

export default JeansCoverHero;
