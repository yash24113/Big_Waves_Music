import React, { useState, useEffect } from 'react';
import logo from '../assets/app_logo.png';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header style={{
            position: isScrolled ? 'fixed' : 'absolute',
            top: 0,
            width: '100%',
            zIndex: 1000,
            background: isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
            backdropFilter: isScrolled ? 'blur(10px)' : 'none',
            padding: isScrolled ? '15px 0' : '25px 0',
            boxShadow: isScrolled ? '0 4px 20px rgba(0,0,0,0.1)' : 'none',
            transition: 'all 0.3s ease'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '0 20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <img
                        src={logo}
                        alt="Big Moves Entertainment"
                        style={{ height: '60px', width: 'auto', objectFit: 'contain' }}
                    />
                </div>

                {/* Nav */}
                <nav style={{ display: 'flex', gap: '40px' }} className="nav-links">
                    {['CORE SERVICES', 'JINGLE SHOWCASE', 'TESTIMONIALS'].map((item) => (
                        <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} style={{
                            color: '#333',
                            textDecoration: 'none',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px'
                        }}>
                            {item}
                        </a>
                    ))}
                </nav>

                {/* CTA */}
                <button style={{
                    background: '#ff5e00',
                    color: 'white',
                    padding: '12px 30px',
                    borderRadius: '30px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    border: 'none',
                    boxShadow: '0 4px 15px rgba(255, 94, 0, 0.3)',
                    cursor: 'pointer'
                }}>
                    Book a Call
                </button>
            </div>
            <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
        }
      `}</style>
        </header>
    );
};

export default Header;
