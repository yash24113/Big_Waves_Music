import React from 'react';
import { motion } from 'framer-motion';
import { Play, Music } from 'lucide-react';
import heroBg from '../assets/hero-bg.png';

const Hero = () => {
    return (
        <section style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '160px 20px 60px',
            position: 'relative',
            overflow: 'hidden',
            background: '#fff3f0'
        }}>
            {/* Background Gradients matching image */}
            {/* Soft pink glow left/bottom */}
            <div style={{
                position: 'absolute',
                top: '0%',
                left: '-10%',
                width: '60vw',
                height: '60vw',
                background: 'radial-gradient(circle, rgba(255,200,200,0.4) 0%, transparent 70%)',
                filter: 'blur(80px)',
                zIndex: 0
            }}></div>
            {/* Bright Orange glow top right */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-10%',
                width: '50vw',
                height: '50vw',
                background: 'radial-gradient(circle, rgba(255, 94, 0, 0.25) 0%, transparent 60%)',
                filter: 'blur(100px)',
                zIndex: 0
            }}></div>

            {/* Wave Pattern SVG - Enhanced for visibility as requested */}
            <div style={{ position: 'absolute', left: '-5%', bottom: '5%', opacity: 0.15, zIndex: 0, transform: 'rotate(-10deg)' }}>
                <svg width="800" height="600" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                    <path d="M0 80 Q 25 30 50 80 T 100 80" fill="none" stroke="#ff5e00" strokeWidth="0.3" />
                    <path d="M0 85 Q 25 35 50 85 T 100 85" fill="none" stroke="#ff5e00" strokeWidth="0.3" />
                    <path d="M0 90 Q 25 40 50 90 T 100 90" fill="none" stroke="#ff5e00" strokeWidth="0.3" />
                    <path d="M0 95 Q 25 45 50 95 T 100 95" fill="none" stroke="#ff5e00" strokeWidth="0.3" />
                    {/* Extra lines for density */}
                    <path d="M0 75 Q 25 25 50 75 T 100 75" fill="none" stroke="#ff5e00" strokeWidth="0.3" />
                </svg>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{ zIndex: 1, textAlign: 'center', maxWidth: '850px' }}
            >
                <h1 style={{
                    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                    lineHeight: 1.2,
                    marginBottom: '30px',
                    color: '#000',
                    fontWeight: 700,
                    fontFamily: "'Orbitron', sans-serif",
                    letterSpacing: '-1px'
                }}>
                    Get your brand its very own <br />
                    musical Identity!
                </h1>
                <p style={{
                    maxWidth: '750px',
                    margin: '0 auto 40px',
                    color: '#444',
                    fontSize: '1rem',
                    lineHeight: 1.6,
                    fontWeight: 400
                }}>
                    A customised branding jingle makes your brand stand out in the competition. Every sound we create is curated to reflect the brand's vision, reinforce brand recall, and perform across platforms - turning repeated exposure into long-term recognition.
                </p>

                <div style={{ marginBottom: '60px' }}>
                    <button style={{
                        background: 'black',
                        color: 'white',
                        padding: '14px 35px',
                        borderRadius: '30px',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
                    }}>
                        Make Whatsapp Call
                    </button>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                style={{ width: '100%', maxWidth: '870px', position: 'relative', zIndex: 1 }}
            >
                <div style={{
                    borderRadius: '40px',
                    overflow: 'hidden',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
                    position: 'relative',
                    aspectRatio: '870/472',
                    background: '#000'
                }}>
                    <img
                        src={heroBg}
                        alt="Studio Setup"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />

                    {/* Play Button Overlay */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '80px',
                        height: '80px',
                        background: 'rgba(0,0,0,0.6)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        backdropFilter: 'blur(5px)',
                        border: '1px solid rgba(255,255,255,0.2)'
                    }}>
                        <Play fill="#ff5e00" color="#ff5e00" size={32} style={{ marginLeft: '5px' }} />
                    </div>
                </div>

                {/* Floating Music Note */}
                <motion.div
                    animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    style={{
                        position: 'absolute',
                        bottom: '20%',
                        right: '-5%',
                        opacity: 1
                    }}
                >
                    <Music size={48} color="black" strokeWidth={2} />
                </motion.div>

                {/* Floating Note Left */}
                <motion.div
                    animate={{ y: [0, -20, 0], rotate: [0, -5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, delay: 1 }}
                    style={{
                        position: 'absolute',
                        top: '10%',
                        left: '-5%',
                        opacity: 1,
                        filter: 'blur(2px)'
                    }}
                >
                    <Music size={32} color="black" strokeWidth={2} />
                </motion.div>

            </motion.div>
        </section>
    );
};

export default Hero;
