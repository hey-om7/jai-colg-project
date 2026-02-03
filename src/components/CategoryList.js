import React from 'react';
import { Link } from 'react-router-dom';
import bathTowelImg from '../assets/towels.png';
import handTowelImg from '../assets/towels.png'; // Reusing for now, close up
import faceTowelImg from '../assets/face_towels.png';
import dinnerNapkinImg from '../assets/napkins.png';
import cocktailNapkinImg from '../assets/cocktail_napkins.png';
import kitchenLinenImg from '../assets/kitchen_linens.png';

const categories = [
    {
        id: 1,
        name: 'Bath Towels',
        image: bathTowelImg,
        description: 'Wrap yourself in luxury'
    },
    {
        id: 2,
        name: 'Hand Towels',
        image: handTowelImg,
        description: 'Soft touch for your hands'
    },
    {
        id: 3,
        name: 'Face Towels',
        image: faceTowelImg,
        description: 'Gentle on delicate skin'
    },
    {
        id: 4,
        name: 'Dinner Napkins',
        image: dinnerNapkinImg,
        description: 'Elevate your dining'
    },
    {
        id: 5,
        name: 'Cocktail Napkins',
        image: cocktailNapkinImg,
        description: 'For elegant gatherings'
    },
    {
        id: 6,
        name: 'Kitchen Linens',
        image: kitchenLinenImg,
        description: 'Style meets function'
    },
];

const CategoryList = () => {
    return (
        <section className="featured-products" id="shop">
            <div className="container">
                <h2 className="section-title">Shop by Category</h2>
                <div className="product-grid">
                    {categories.map((category) => (
                        <div key={category.id} className="product-card">
                            <img src={category.image} alt={category.name} className="product-image" />
                            <div className="product-info">
                                <h3>{category.name}</h3>
                                <p style={{ color: '#666', marginBottom: '15px' }}>{category.description}</p>
                                <Link to={`/category/${category.id}`} className="btn-secondary" style={{ display: 'inline-block', textDecoration: 'none' }}>
                                    Explore
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryList;
