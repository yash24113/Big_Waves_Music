import React from 'react';
import { motion } from 'framer-motion';

const Features = () => {
    const items = [
        {
            title: "Sound Builds Faster Recall Than Visuals",
            desc: "A consistent sonic signature helps audiences identify your brand even with minimal visual exposure. Over time, the sound itself becomes a shortcut to brand recognition."
        },
        {
            title: "Neuroscience of Repetition & Emotion",
            desc: "Repetition strengthens neural pathways, making your brand feel familiar and trustworthy. Emotion-driven melodies stay in memory longer than spoken or visual messages alone."
        },
        {
            title: "Memorability Across Platforms",
            desc: "A strong jingle maintains brand continuity across online and offline touchpoints. It ensures your brand sounds the same, whether experienced live, on-air, or on-screen."
        }
    ];

    return (
        <section style={{
            background: '#000',
            minHeight: '80vh',
            padding: '100px 20px',
            color: 'white',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                <h2 style={{
                    fontSize: 'clamp(2rem, 4vw, 3rem)',
                    fontFamily: "'Orbitron', sans-serif",
                    fontWeight: 700,
                    marginBottom: '20px'
                }}>
                    Importance Of A Brand Anthem/ Product Jingle!
                </h2>
                <div style={{
                    width: '60px',
                    height: '4px',
                    background: '#ff5e00',
                    margin: '0 auto',
                    borderRadius: '2px'
                }}></div>
            </div>

            <div className="features-grid" style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '0px',
                borderTop: '1px solid rgba(255,255,255,0.1)',
                borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}>
                <style>{`
                    @media (max-width: 900px) {
                        .features-grid { 
                            grid-template-columns: 1fr !important;
                        }
                        .feature-item {
                            border-right: none !important;
                            border-bottom: 1px solid rgba(255,255,255,0.1);
                        }
                        .feature-item:last-child {
                            border-bottom: none !important;
                        }
                    }
                `}</style>
                {items.map((item, index) => (
                    <motion.div
                        key={index}
                        className="feature-item"
                        style={{
                            padding: '60px 40px',
                            textAlign: 'center',
                            borderRight: index !== items.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none'
                        }}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                    >
                        <h3 style={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontSize: '1.4rem',
                            marginBottom: '30px',
                            lineHeight: 1.4,
                            fontWeight: 700
                        }}>
                            {item.title}
                        </h3>
                        <p style={{
                            color: '#a0a0a0',
                            lineHeight: 1.8,
                            fontSize: '0.95rem'
                        }}>
                            {item.desc}
                        </p>
                    </motion.div>
                ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '60px' }}>
                <p style={{ fontSize: '1.2rem', color: '#fff' }}>
                    This is not an expense. This is <span style={{ color: '#ff5e00', fontWeight: 700 }}>BRAND EQUITY.</span>
                </p>
            </div>
        </section>
    );
};

export default Features;
