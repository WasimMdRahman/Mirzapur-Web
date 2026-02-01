import React from 'react';
import { motion } from 'framer-motion';

const FireEmbers = () => {
    // Generate 60 unique embers
    const embers = Array.from({ length: 60 }).map((_, i) => ({
        id: i,
        size: Math.random() * 4 + 1,
        left: `${Math.random() * 100}%`,
        duration: Math.random() * 3 + 4,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.5 + 0.3,
    }));

    return (
        <div className="fire-embers-container">
            {embers.map((ember) => (
                <motion.div
                    key={ember.id}
                    className="ember"
                    initial={{ y: '-10%', opacity: 0 }}
                    animate={{
                        y: ['0%', '110%'],
                        opacity: [0, ember.opacity, 0],
                        x: [0, Math.random() * 100 - 50],
                        scale: [1, 1.2, 0.8]
                    }}
                    transition={{
                        duration: ember.duration,
                        repeat: Infinity,
                        delay: ember.delay,
                        ease: "linear"
                    }}
                    style={{
                        position: 'absolute',
                        left: ember.left,
                        top: 0,
                        width: ember.size,
                        height: ember.size,
                        backgroundColor: '#ff5e00',
                        borderRadius: '50%',
                        zIndex: 1,
                        boxShadow: '0 0 10px #ffae00, 0 0 20px #ff5e00',
                        pointerEvents: 'none',
                    }}
                />
            ))}
            <style jsx>{`
                .fire-embers-container {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    pointer-events: none;
                    z-index: 1;
                    overflow: hidden;
                }
            `}</style>
        </div>
    );
};

export default FireEmbers;
