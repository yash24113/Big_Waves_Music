import React from 'react';
import { motion } from 'framer-motion';
import whoAreImg from '../assets/who_are.png';

const SoundSection = () => {
    return (
        <section style={{
            background: 'linear-gradient(180deg, #ffffff 0%, #fff0e5 100%)',
            padding: '80px 20px',
            textAlign: 'center',
            overflow: 'hidden'
        }}>
            {/* Header Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ maxWidth: '900px', margin: '0 auto 60px' }}
            >
                <div style={{ marginBottom: '20px' }}>
                    <h2 style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '1.8rem',
                        fontWeight: 700,
                        color: '#000',
                        display: 'inline-block',
                        position: 'relative',
                        paddingBottom: '10px'
                    }}>
                        Who We Are & Why It Works
                        <span style={{
                            position: 'absolute',
                            bottom: 0,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: '40px',
                            height: '3px',
                            background: '#ff5e00'
                        }}></span>
                    </h2>
                </div>

                <h1 style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                    fontWeight: 900,
                    fontStyle: 'italic',
                    lineHeight: 1.2,
                    textTransform: 'uppercase',
                    marginBottom: '40px'
                }}>
                    THE <span style={{ color: '#ff5e00' }}>SOUND BEHIND</span> THE <span style={{ color: '#ff5e00' }}>BRAND</span>
                </h1>

                <p style={{
                    color: '#666',
                    fontSize: '1rem',
                    marginBottom: '20px',
                    lineHeight: 1.6
                }}>
                    Big Moves Entertainment is an entertainment company creating powerful sound experiences for brands, artists, and record labels. Our core services include branding jingles for advertisements and campaigns, along with professional mixing & mastering for both branded content and original music by independent artists and record labels - where quality, clarity, and impact are non-negotiable.
                </p>

                <p style={{
                    color: '#666',
                    fontSize: '1rem',
                    marginBottom: '40px',
                    lineHeight: 1.6
                }}>
                    Creative direction is led by Kabiraa, an experienced music composer, lyricist, rapper, and performer with a strong footprint across commercial and live entertainment spaces. Backed by a skilled team of musicians and engineers, we deliver sound that feels premium, polished, and ready for release or broadcast. Whether it's a brand message or an artist's song, we make sure it's heard, remembered, and felt. <span style={{ color: '#ff5e00' }}>We don't create random tunes.</span> We engineer <span style={{ color: '#ff5e00' }}>recognisable brand sound</span> that aligns with how your audience feels, remembers, and responds.
                </p>

                <button style={{
                    background: 'black',
                    color: 'white',
                    padding: '14px 35px',
                    borderRadius: '30px',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
                }}>
                    Make a big move with your brand jingle
                </button>
            </motion.div>

            {/* Image & Floating Text */}
            <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <img
                        src={whoAreImg}
                        alt="Who We Are"
                        style={{ width: '100%', display: 'block' }}
                    />
                </motion.div>

                {/* Rotating Circular Text */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    style={{
                        position: 'absolute',
                        top: '20%',
                        right: '0%',
                        width: '180px',
                        height: '180px',
                        zIndex: 10
                    }}
                >
                    <svg viewBox="0 0 100 100" width="100%" height="100%">
                        <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                        <text>
                            <textPath href="#circlePath" fill="#ff5e00" fontSize="11" fontWeight="600" letterSpacing="4px">
                                SOUND IS WHAT STAYS
                            </textPath>
                        </text>
                    </svg>
                </motion.div>

                {/* Musical Notes for Ambiance */}
                <motion.div
                    animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    style={{ position: 'absolute', bottom: '10%', left: '10%', color: '#333' }}
                >
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>
                </motion.div>
            </div>
        </section>
    );
};

export default SoundSection;
