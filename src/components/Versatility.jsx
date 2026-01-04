import React from 'react';
import { motion } from 'framer-motion';
import pianoKeys from '../assets/piano_keys.png';

const Versatility = () => {
    return (
        <section style={{
            background: 'white',
            position: 'relative',
            padding: '100px 20px',
            overflow: 'hidden',
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center'
        }}>
            {/* Background Gradients */}
            {/* Background Gradients */}
            <div style={{
                position: 'absolute',
                top: '0%',
                left: '-5%',
                width: '40vw',
                height: '50vw',
                background: 'radial-gradient(circle, rgba(180, 160, 230, 0.3) 0%, transparent 70%)',
                filter: 'blur(80px)',
                zIndex: 0
            }}></div>
            <div style={{
                position: 'absolute',
                top: '10%',
                right: '-10%',
                width: '50vw',
                height: '50vw',
                background: 'radial-gradient(circle, rgba(255, 120, 100, 0.2) 0%, transparent 60%)',
                filter: 'blur(80px)',
                zIndex: 0
            }}></div>

            <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '650px' }}>

                    {/* Header */}
                    <div style={{ marginBottom: '40px' }}>
                        <h2 style={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontSize: '2rem',
                            fontWeight: 700,
                            color: '#000',
                            display: 'inline-block',
                            position: 'relative',
                            paddingBottom: '10px'
                        }}>
                            What Is Our Versatility?
                            <span style={{
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                width: '40px',
                                height: '3px',
                                background: '#ff5e00'
                            }}></span>
                        </h2>
                    </div>

                    {/* Main Headline */}
                    <h1 style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        fontWeight: 900,
                        fontStyle: 'italic',
                        lineHeight: 1.1,
                        marginBottom: '40px',
                        color: 'black',
                        textTransform: 'uppercase'
                    }}>
                        ONE <span style={{ color: '#ff5e00' }}>JINGLE</span>. MANY <br />
                        TOUCHPOINTS.
                    </h1>

                    {/* Text Content */}
                    <p style={{
                        color: '#666',
                        fontSize: '1rem',
                        marginBottom: '30px',
                        lineHeight: 1.6
                    }}>
                        We don't create different jingles for different formats. We create one core brand sound that adapts seamlessly wherever your brand shows up.
                    </p>

                    <p style={{
                        color: '#666',
                        fontSize: '1rem',
                        marginBottom: '40px',
                        lineHeight: 1.6
                    }}>
                        Our jingles are designed for real-world usage, not just studio appreciation, engineered to stay consistent, recognisable, and effective across platforms and moments.
                    </p>
                </div>
            </div>

            {/* Piano Keys Image */}
            <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                height: '100%',
                width: '30%',
                zIndex: 1,
                display: 'flex',
                justifyContent: 'flex-end'
            }}>
                <img
                    src={pianoKeys}
                    alt="Piano Keys"
                    style={{
                        height: '100%',
                        width: 'auto',
                        objectFit: 'cover',
                        opacity: 0.9
                    }}
                />
            </div>
            {/* Mobile adjustment for image opacity/position */}
            <style>{`
                @media (max-width: 900px) {
                    img[alt="Piano Keys"] {
                        opacity: 0.1 !important;
                        object-position: right;
                    }
                }
            `}</style>

        </section>
    );
};

export default Versatility;
