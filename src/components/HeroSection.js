import React from 'react';
import { motion } from 'framer-motion';
import { fadeInLeft, fadeInRight } from '../utils/animationVariants';
import heroIllustration from '../assets/images/me_coding_animals.webp';
import './HeroSection.scss';

const HeroSection = () => {
  const scrollToJourney = () => {
    document.getElementById('journey').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-gradient-bg" />

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial="hidden"
          animate="visible"
          variants={fadeInLeft}
        >
          <h1>
            <span className="name-text">Alouise Quiatchon</span>
            <span className="tech-label">Fullstack Engineer</span>
          </h1>
          <p className="hero-tagline">
            Building <span className="accent">AI tooling</span> and{' '}
            <span className="accent">full-stack apps</span> at Pathstream, and{' '}
            <span className="accent">personal projects</span> on the side
          </p>
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToJourney}
            aria-label="Scroll to journey section"
          >
            Explore My Journey
          </motion.button>
        </motion.div>

        <motion.div
          className="hero-illustration"
          initial="hidden"
          animate="visible"
          variants={fadeInRight}
        >
          <div className="image-wrapper">
            <img
              src={heroIllustration}
              alt="Alouise coding with animals"
              width={784}
              height={1168}
              loading="eager"
              fetchpriority="high"
            />
            <div className="image-overlay" />
          </div>
          <div className="illustration-glow" />
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <i className="fa fa-chevron-down" aria-hidden="true" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
