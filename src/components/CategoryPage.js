
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProductsByCategory } from '../data/products';

const CategoryPage = () => {
    const { id } = useParams();
    const products = getProductsByCategory(id);

    // Map ID to Name for display title
    const categoryNames = {
        1: 'Bath Towels',
        2: 'Hand Towels',
        3: 'Face Towels',
        4: 'Dinner Napkins',
        5: 'Cocktail Napkins',
        6: 'Kitchen Linens'
    };

    const categoryName = categoryNames[id] || 'Category';

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    return (
        <div className="category-page" style={{ padding: '80px 0' }}>
            <div className="container">
                <h2 className="section-title">{categoryName} Collection</h2>
                {products.length === 0 ? (
                    <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>No products found in this category.</p>
                ) : (
                    <div className="product-grid">
                        {products.map((product) => (
                            <div key={product.id} className="product-card">
                                <img src={product.image} alt={product.name} className="product-image" />
                                <div className="product-info">
                                    <h3>{product.name}</h3>
                                    <span className="price">{product.price}</span>
                                    <button className="btn-secondary">Add to Cart</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryPage;
