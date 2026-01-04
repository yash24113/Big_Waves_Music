import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import studioImg from '../assets/testimonial_studio.png';
import guitaristImg from '../assets/testimonial_guitarist.png';
import singerImg from '../assets/singer.png'; // Fallback to existing asset

const Testimonials = () => {
    const people = [
        {
            name: "John Doe",
            role: "Marketing Head",
            image: studioImg,
        },
        {
            name: "Dhruv Gujaral",
            role: "ABC Founder",
            image: guitaristImg,
        },
        {
            name: "Keerthi Rani",
            role: "Marketing Head",
            image: singerImg,
        }
    ];

    return (
        <section style={{
            background: 'white',
            padding: '100px 20px',
            textAlign: 'center'
        }}>
            {/* Header */}
            <div style={{ marginBottom: '60px' }}>
                <h2 style={{
                    fontFamily: "'Orbitron', sans-serif",
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: '#000',
                    display: 'inline-block',
                    position: 'relative',
                    paddingBottom: '10px'
                }}>
                    Testimonials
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

            {/* Cards Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '40px',
                maxWidth: '1200px',
                margin: '0 auto'
            }}>
                {people.map((person, index) => (
                    <div key={index} style={{ textAlign: 'center' }}>
                        {/* Image Container */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            style={{
                                position: 'relative',
                                borderRadius: '40px',
                                overflow: 'hidden',
                                aspectRatio: '1/1',
                                marginBottom: '30px',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                            }}
                        >
                            <img
                                src={person.image}
                                alt={person.name}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    display: 'block'
                                }}
                            />

                            {/* Play Button Overlay */}
                            <div style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '70px',
                                height: '70px',
                                background: 'rgba(0,0,0,0.6)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                backdropFilter: 'blur(5px)'
                            }}>
                                <Play fill="#ff5e00" color="#ff5e00" size={32} style={{ marginLeft: '5px' }} />
                            </div>
                        </motion.div>

                        {/* Text Info */}
                        <h3 style={{
                            fontFamily: "'Orbitron', sans-serif",
                            fontSize: '1.4rem',
                            fontWeight: 700,
                            marginBottom: '10px'
                        }}>
                            {person.name}
                        </h3>
                        <p style={{
                            color: '#888',
                            fontSize: '0.9rem',
                            fontWeight: 400
                        }}>
                            {person.role}
                        </p>
                    </div>
                ))}
            </div>
            <style>{`
                @media (max-width: 900px) {
                    .testimonial-grid {
                         grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Testimonials;
