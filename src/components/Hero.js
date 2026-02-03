
import React from 'react';
import heroImage from '../assets/hero.png';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <img src={heroImage} alt="Luxury Towels" className="hero-image" />
            <div className="hero-content">
                <h1>Experience True Luxury</h1>
                <p>Wrap yourself in the softness of our premium organic cotton towels and napkins.</p>
                <button className="btn-primary">Shop Collection</button>
            </div>
        </section>
    );
};

export default Hero;
