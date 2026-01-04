import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const AudioShowcase = () => {
    const tracks = [
        {
            name: "Lorem Ipsum is simply",
            desc: "industry's standard dummy text ever since t...",
            img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=150&h=150"
        },
        {
            name: "Lorem Ipsum is simply",
            desc: "industry's standard dummy text ever since t...",
            img: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=150&h=150"
        },
        {
            name: "Lorem Ipsum is simply",
            desc: "industry's standard dummy text ever since t...",
            img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=150&h=150"
        },
        {
            name: "Lorem Ipsum is simply",
            desc: "industry's standard dummy text ever since t...",
            img: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=150&h=150"
        }
    ];

    return (
        <section style={{
            background: 'linear-gradient(135deg, #fffcf5 0%, #fff0f5 50%, #f0f8ff 100%)',
            padding: '100px 20px',
            textAlign: 'center'
        }}>
            {/* Header */}
            <div style={{ marginBottom: '60px' }}>
                <h2 style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: '#000',
                    display: 'inline-block',
                    position: 'relative',
                    paddingBottom: '10px',
                    marginBottom: '20px'
                }}>
                    Jingle Showcase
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

                <h1 style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                    fontWeight: 900,
                    fontStyle: 'italic',
                    textTransform: 'uppercase',
                    marginBottom: '20px',
                    lineHeight: 1.2
                }}>
                    HEAR BRANDS COME <span style={{ color: '#ff5e00' }}>ALIVE</span>
                </h1>

                <p style={{ color: '#666', fontSize: '1rem' }}>
                    Scroll through our jingle showcase and experience how different brand personalities translate into sound.
                </p>
            </div>

            {/* Audio List Card */}
            <div style={{
                background: 'white',
                borderRadius: '30px',
                padding: '40px',
                maxWidth: '1000px',
                margin: '0 auto',
                boxShadow: '0 20px 40px rgba(0,0,0,0.05)'
            }}>
                {tracks.map((track, index) => (
                    <div key={index} style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: index !== tracks.length - 1 ? '30px' : '0',
                        gap: '20px',
                        flexWrap: 'wrap'
                    }}>
                        {/* Track Info */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1, minWidth: '250px' }}>
                            <img
                                src={track.img}
                                alt={track.name}
                                style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '12px',
                                    objectFit: 'cover'
                                }}
                            />
                            <div style={{ textAlign: 'left' }}>
                                <h4 style={{ margin: '0 0 5px 0', fontSize: '1rem', fontWeight: 600 }}>{track.name}</h4>
                                <p style={{ margin: 0, fontSize: '0.8rem', color: '#999' }}>{track.desc}</p>
                            </div>
                        </div>

                        {/* Fake Waveform */}
                        <div style={{ flex: 1, height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '3px', minWidth: '200px', overflow: 'hidden' }}>
                            {[...Array(40)].map((_, i) => (
                                <div key={i} style={{
                                    width: '3px',
                                    height: `${20 + Math.random() * 60}%`,
                                    background: i < 20 ? '#ffbca0' : '#e0e0e0', // Partial progress color
                                    borderRadius: '2px'
                                }}></div>
                            ))}
                        </div>

                        {/* Play Button */}
                        <button style={{
                            background: 'black',
                            color: 'white',
                            border: 'none',
                            padding: '10px 25px',
                            borderRadius: '30px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: 600
                        }}>
                            Play <span style={{ color: '#ff5e00', fontSize: '0.8rem' }}>▶</span>
                        </button>
                    </div>
                ))}
            </div>
            <style>{`
                @media (max-width: 768px) {
                    .waveform-container { display: none !important; }
                }
            `}</style>
        </section>
    );
};

export default AudioShowcase;
