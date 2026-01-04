import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

const ClientFeedback = () => {
    const scrollContainer = useRef(null);

    const scroll = (direction) => {
        if (scrollContainer.current) {
            const scrollAmount = 350;
            scrollContainer.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const feedbacks = [
        {
            text: "Our campaign recall improved noticeably after introducing a brand jingle.",
            name: "John Doe",
            role: "Marketing Head",
            // Green gradient
            bg: "linear-gradient(180deg, #ffffff 0%, #dcfce7 100%)",
            border: "#bbf7d0"
        },
        {
            text: "The sound became part of our identity — not just a campaign asset.",
            name: "John Doe",
            role: "Founder",
            // Purple gradient
            bg: "linear-gradient(180deg, #ffffff 0%, #e9d5ff 100%)",
            border: "#e9d5ff"
        },
        {
            text: "Fast, collaborative, and creatively sharp. Exactly what marketing teams need.",
            name: "John Doe",
            role: "Marketing Head",
            // Orange gradient
            bg: "linear-gradient(180deg, #ffffff 0%, #ffedd5 100%)",
            border: "#fed7aa"
        }
    ];

    return (
        <section style={{
            background: 'white',
            padding: '100px 20px',
            overflow: 'hidden'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                gap: '40px',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between'
            }}>

                {/* Left Side: Header & CTA */}
                <div style={{ flex: '0 0 300px' }}>
                    <div style={{ marginBottom: '20px' }}>
                        <Quote fill="#ff5e00" color="#ff5e00" size={48} style={{ transform: 'rotate(180deg)', marginBottom: '10px' }} />
                    </div>

                    <h2 style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '3rem',
                        fontWeight: 700,
                        lineHeight: 1.2,
                        marginBottom: '30px',
                        color: 'black'
                    }}>
                        What Our <br />
                        Clients Say <br />
                        About Us
                    </h2>

                    <button style={{
                        background: 'black',
                        color: 'white',
                        padding: '15px 35px',
                        borderRadius: '30px',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        border: 'none',
                        cursor: 'pointer',
                        marginTop: '10px'
                    }}>
                        Book a Jingle Strategy Call
                    </button>
                </div>

                {/* Right Side: Carousel */}
                <div style={{
                    flex: '1',
                    position: 'relative',
                    maxWidth: '850px' // Ensure it doesn't stretch too far
                }}>
                    <div
                        ref={scrollContainer}
                        style={{
                            display: 'flex',
                            gap: '20px',
                            overflowX: 'auto',
                            padding: '20px 10px',
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                            scrollSnapType: 'x mandatory'
                        }}
                        className="hide-scrollbar"
                    >
                        {feedbacks.map((item, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                style={{
                                    flex: '0 0 280px', // Exact width card
                                    background: item.bg,
                                    borderRadius: '20px',
                                    padding: '30px',
                                    scrollSnapAlign: 'start',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    height: '320px'
                                }}
                            >
                                <div>
                                    <Quote fill="#ff5e00" color="#ff5e00" size={20} style={{ marginBottom: '20px', opacity: 1 }} />

                                    <p style={{
                                        fontSize: '1rem',
                                        lineHeight: 1.5,
                                        color: '#555',
                                        marginBottom: '30px'
                                    }}>
                                        {item.text}
                                    </p>
                                </div>

                                <div>
                                    <div style={{ width: '40px', height: '2px', background: '#ff5e00', marginBottom: '15px' }}></div>

                                    <h4 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '1rem', fontWeight: 700, margin: '0 0 5px 0' }}>
                                        {item.name}
                                    </h4>
                                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#666' }}>
                                        {item.role}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Controls below carousel */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', padding: '0 10px', alignItems: 'center' }}>
                        <button onClick={() => scroll('left')} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                            <ArrowLeft color="#ccc" size={24} />
                        </button>

                        <div style={{ display: 'flex', gap: '5px' }}>
                            <div style={{ width: '6px', height: '6px', background: 'black', borderRadius: '50%' }}></div>
                            <div style={{ width: '6px', height: '6px', background: '#e0e0e0', borderRadius: '50%' }}></div>
                            <div style={{ width: '6px', height: '6px', background: '#e0e0e0', borderRadius: '50%' }}></div>
                        </div>

                        <button onClick={() => scroll('right')} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}>
                            <ArrowRight color="#ccc" size={24} />
                        </button>
                    </div>
                </div>
            </div>
            <style>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                 @media (max-width: 900px) {
                    .hide-scrollbar {
                        flex-direction: column;
                    }
                    div[style*="flex-wrap: wrap"] {
                        flex-direction: column;
                        align-items: center;
                        text-align: center;
                    }
                 }
            `}</style>
        </section>
    );
};

export default ClientFeedback;
