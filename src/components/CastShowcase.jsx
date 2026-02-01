import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { characters } from '../data/characters';
import FireEmbers from './FireEmbers';
import '../cast.css';

const CastShowcase = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    const slideVariants = {
        enter: (direction) => ({
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            opacity: 1,
        },
        exit: (direction) => ({
            zIndex: 0,
            opacity: 0,
        }),
    };

    const nextCharacter = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % characters.length);
    };

    const prevCharacter = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + characters.length) % characters.length);
    };

    const character = characters[currentIndex];

    return (
        <section className="cast-section" id="cast-section">
            <FireEmbers />
            <div className="cast-container">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                    <motion.div
                        key={currentIndex}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            opacity: { duration: 0.5 },
                        }}
                        className="character-view"
                    >
                        {/* Left Side: Text */}
                        <div className="text-content">
                            <motion.div
                                initial={{ x: -100, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{
                                    delay: 0.2,
                                    duration: 1,
                                    ease: [0.33, 1, 0.68, 1]
                                }}
                            >

                                <motion.h2
                                    className="char-name"
                                    initial={{ x: -50, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.4, duration: 0.8 }}
                                >
                                    {character.name}
                                </motion.h2>

                                <motion.div
                                    className="divider"
                                    initial={{ scaleX: 0, originX: 0, opacity: 0 }}
                                    animate={{ scaleX: 1, opacity: 1 }}
                                    transition={{ delay: 0.6, duration: 0.8 }}
                                />

                                <motion.p
                                    className="char-description"
                                    initial={{ x: -30, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.7, duration: 0.8 }}
                                >
                                    {character.description}
                                </motion.p>
                            </motion.div>
                        </div>

                        {/* Right Side: Image */}
                        <div className="image-content">
                            <motion.div
                                className="image-wrapper"
                                initial={{ scale: 0.5, opacity: 0, rotateY: 20 }}
                                animate={{ scale: 1, opacity: 1, rotateY: 0 }}
                                transition={{
                                    duration: 1,
                                    ease: [0.34, 1.3, 0.64, 1],
                                    opacity: { duration: 0.6 }
                                }}
                            >
                                {character.image && (
                                    <img src={character.image} alt={character.name} className="char-image" />
                                )}
                                <div className="image-overlay" />
                            </motion.div>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Controls */}
                <div className="nav-controls">
                    <button onClick={prevCharacter} className="nav-btn" aria-label="Previous">
                        <ChevronLeft size={48} />
                    </button>
                    <button onClick={nextCharacter} className="nav-btn" aria-label="Next">
                        <ChevronRight size={48} />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CastShowcase;
