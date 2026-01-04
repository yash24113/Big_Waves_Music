import React from 'react';
import { Instagram, Linkedin, Youtube } from 'lucide-react';
import logo from '../assets/app_logo.png';

const Footer = () => {
    return (
        <footer style={{
            background: '#f8f8f8',
            padding: '40px 20px',
            borderTop: '1px solid #eee'
        }}>
            <div style={{
                maxWidth: '1400px',
                margin: '0 auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '30px'
            }}>

                {/* Left: Logo */}
                <div style={{ flex: '0 0 auto' }}>
                    <img
                        src={logo}
                        alt="Big Moves Entertainment"
                        style={{ height: '70px', width: 'auto', objectFit: 'contain' }}
                    />
                </div>

                {/* Center: Tagline */}
                <div style={{ flex: '1 1 auto', textAlign: 'center' }}>
                    <h3 style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '1.5rem',
                        fontWeight: 800,
                        color: 'black',
                        margin: 0,
                        letterSpacing: '-0.5px' // Tighter tracking for blocky look
                    }}>
                        Let's talk sound, strategy, and recall.
                    </h3>
                </div>

                {/* Right: Socials & Copyright */}
                <div style={{
                    flex: '0 0 auto',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: '10px'
                }}>
                    {/* Social Icons */}
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <a href="#" style={{ color: 'black' }}><Instagram size={24} strokeWidth={2.5} /></a>
                        <a href="#" style={{ color: 'black' }}><Youtube size={24} strokeWidth={2.5} /></a>
                        <a href="#" style={{ color: 'black' }}><Linkedin size={24} strokeWidth={2.5} /></a>
                    </div>

                    {/* Copyright */}
                    <p style={{
                        margin: 0,
                        fontSize: '0.75rem',
                        color: '#444',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 500
                    }}>
                        © <span style={{ color: '#ff5e00', fontWeight: '700' }}>Big Move Entertainment</span>. All rights reserved.
                    </p>
                </div>

            </div>

            <style>{`
                @media (max-width: 900px) {
                    footer > div {
                        flex-direction: column;
                        text-align: center;
                    }
                    div[style*="align-items: flex-end"] {
                        align-items: center !important;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
