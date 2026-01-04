import React from 'react';
import { motion } from 'framer-motion';
import brandLogos from '../assets/brand_logos.png';

const LogoCloud = () => {
    return (
        <section style={{
            background: 'white',
            padding: '100px 20px',
            textAlign: 'center',
            marginBottom: '40px'
        }}>
            <div style={{ marginBottom: '60px' }}>
                <h2 style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: '#000',
                    display: 'inline-block',
                    position: 'relative',
                    paddingBottom: '10px'
                }}>
                    Chosen by Brands with Intent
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

                <p style={{
                    color: '#666',
                    fontSize: '1rem',
                    marginTop: '20px'
                }}>
                    We've collaborated with brands across
                </p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{
                    maxWidth: '900px',
                    margin: '0 auto',
                    display: 'flex',
                    justifyContent: 'center',
                    padding: '0 20px'
                }}
            >
                <img
                    src={brandLogos}
                    alt="Brand Logos"
                    style={{
                        width: '100%',
                        height: 'auto',
                        objectFit: 'contain'
                    }}
                />
            </motion.div>
        </section>
    );
};

export default LogoCloud;
