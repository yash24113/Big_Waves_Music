import React from 'react';
import { motion } from 'framer-motion';

const WhyBigWaves = () => {
    const features = [
        {
            title: "Strategy-Led from the First Note",
            desc: "We translate brand intent into a musical identity that fits naturally, not something that feels forced or generic."
        },
        {
            title: "Built for Real Marketing Timelines",
            desc: "Our workflows are structured with clear milestones and dependable delivery, ensuring sound integrates smoothly into your marketing plans."
        },
        {
            title: "Sound That Connects and Stays",
            desc: "We design sonic experiences, not background music. Our sounds build familiarity, evoke emotion, and strengthen recall."
        },
        {
            title: "Collaborative by Design",
            desc: "Our process is feedback-first and transparent. You're involved at the right stages, and there are no last-minute surprises."
        },
        {
            title: "Direct Collaboration with Creators",
            desc: "You work directly with artists and composers who understand branding and marketing, not through layers of intermediaries."
        },
        {
            title: "Scalable, Brand-Friendly Approach",
            desc: "Our pricing and process scale with your needs, making high-quality sound both accessible and sustainable."
        }
    ];

    return (
        <section style={{
            background: 'black',
            padding: '100px 20px',
            borderRadius: '40px',
            margin: '20px',
            color: 'white',
            textAlign: 'center'
        }}>
            {/* Heading Section */}
            <div style={{ marginBottom: '80px' }}>
                <h2 style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                    fontWeight: 700,
                    marginBottom: '10px'
                }}>
                    Why Big Moves Makes Sense for Brands?
                </h2>
                <div style={{ width: '40px', height: '3px', background: '#ff5e00', margin: '0 auto 40px' }}></div>

                <div style={{ position: 'relative', display: 'inline-block' }}>
                    <h1 style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 'clamp(2rem, 5vw, 4rem)',
                        fontWeight: 900,
                        fontStyle: 'italic',
                        color: 'white',
                        lineHeight: 1
                    }}>
                        BECAUSE YOUR BRAND <br />
                        DESERVES A SOUND
                    </h1>
                    {/* <span style={{
                        fontFamily: "'Sacramento', cursive",
                        fontSize: 'clamp(2rem, 4vw, 3rem)',
                        color: '#ff5e00',
                        position: 'absolute',
                        right: '-20px',
                        bottom: '-10px',
                        transform: 'rotate(-10deg)'
                    }}>
                        Not Just a Song.
                    </span> */}
                </div>

                <div style={{ marginTop: '60px', color: '#ccc' }}>
                    <p style={{ marginBottom: '10px', fontSize: '1.1rem' }}>
                        This is where decision-makers ask, <strong style={{ color: 'white' }}>"WHY BIG MOVES?"</strong>
                    </p>
                    <p style={{ fontSize: '1rem', color: '#888' }}>
                        The answer lies in how we approach sound
                    </p>
                </div>
            </div>

            {/* Features Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '60px 40px',
                maxWidth: '1200px',
                margin: '0 auto 80px',
                textAlign: 'left'
            }}>
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        style={{ display: 'flex', gap: '20px' }}
                    >
                        <div style={{ width: '3px', background: '#ff5e00', flexShrink: 0 }}></div>
                        <div>
                            <h3 style={{
                                fontFamily: "'Orbitron', sans-serif",
                                fontSize: '1.2rem',
                                marginBottom: '15px',
                                fontWeight: 700
                            }}>
                                {feature.title}
                            </h3>
                            <p style={{ color: '#888', lineHeight: 1.6, fontSize: '0.95rem' }}>
                                {feature.desc}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div style={{ marginBottom: '40px' }}>
                <p style={{ fontSize: '1.2rem', color: '#ccc', marginBottom: '30px' }}>
                    Let Us Help You Figure Out What Music Resonates With Your Brand
                </p>
                <button style={{
                    background: '#ff5e00',
                    color: 'white',
                    padding: '12px 40px',
                    borderRadius: '30px',
                    fontSize: '1rem',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer'
                }}>
                    let's talk
                </button>
            </div>
        </section>
    );
};

export default WhyBigWaves;
