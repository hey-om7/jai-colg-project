
import React, { useEffect } from 'react';
import heritageImg from '../assets/heritage.png';

const About = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="about-page">
            <section className="about-hero" style={{ padding: '80px 0', backgroundColor: '#fff' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
                        <div className="about-image">
                            <img
                                src={heritageImg}
                                alt="Our Craftsmanship"
                                style={{ width: '100%', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                            />
                        </div>
                        <div className="about-content">
                            <h1 className="section-title" style={{ textAlign: 'left', marginBottom: '30px' }}>Our Heritage</h1>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555', marginBottom: '20px' }}>
                                At AmbarkarTowels, we believe that luxury is found in the details. Founded on a legacy of fine craftsmanship, our journey began with a mission to bring the softest, most durable linens into every home.
                            </p>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555', marginBottom: '20px' }}>
                                Every towel and napkin in our collection is woven using premium organic cotton and traditional techniques passed down through generations. We combine time-honored artistry with modern sustainability to create products that are as gentle on the earth as they are on your skin.
                            </p>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#555' }}>
                                From our family to yours, we invite you to experience the extraordinary comfort of AmbarkarTowels.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="values" style={{ padding: '80px 0', backgroundColor: 'var(--color-accent)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px', textAlign: 'center' }}>
                        <div className="value-card">
                            <h3 style={{ marginBottom: '15px', color: 'var(--color-primary)' }}>Quality First</h3>
                            <p style={{ color: '#666' }}>We source only the finest long-staple cotton for unmatched softness and absorbance.</p>
                        </div>
                        <div className="value-card">
                            <h3 style={{ marginBottom: '15px', color: 'var(--color-primary)' }}>Sustainable</h3>
                            <p style={{ color: '#666' }}>Our manufacturing processes are designed to minimize environmental impact.</p>
                        </div>
                        <div className="value-card">
                            <h3 style={{ marginBottom: '15px', color: 'var(--color-primary)' }}>Artisan Made</h3>
                            <p style={{ color: '#666' }}>Every piece is inspected by master weavers to ensure perfect finish and detail.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
