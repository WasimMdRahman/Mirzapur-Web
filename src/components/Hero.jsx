import React from 'react';
import { motion } from 'framer-motion';
import '../hero.css';

const Hero = ({ onMeetCharacters }) => {
    return (
        <section className="hero">
            <div className="hero-bg-wrapper">
                <motion.div
                    className="hero-bg"
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
                    style={{ backgroundImage: `url('/images/background1.png')` }}
                />
                <div className="hero-overlay" />
            </div>

            <div className="hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
                    className="hero-inner-content"
                >
                    <div className="title-stagger">
                        <h1 className="hero-title">Mirzapur</h1>
                        <h2 className="hero-subtitle hindi-text">मिर्ज़ापुर</h2>
                    </div>

                    <p className="hero-tagline">
                        Where power is not inherited, it's snatched. <br />
                        Where crime is law, and fear is the only currency.
                    </p>

                    <motion.button
                        className="hero-btn"
                        onClick={onMeetCharacters}
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(185, 28, 28, 0.9)' }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Meet the Legends of Mirzapur
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
