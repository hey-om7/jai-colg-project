
import React, { useState, useEffect } from 'react';
import { products } from '../data/products';

const categories = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Bath Towels' },
    { id: 2, name: 'Hand Towels' },
    { id: 3, name: 'Face Towels' },
    { id: 4, name: 'Dinner Napkins' },
    { id: 5, name: 'Cocktail Napkins' },
    { id: 6, name: 'Kitchen Linens' },
];

const ShopPage = () => {
    const [activeCategory, setActiveCategory] = useState(0);
    const [filteredProducts, setFilteredProducts] = useState(products);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        if (activeCategory === 0) {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(products.filter(p => p.categoryId === activeCategory));
        }
    }, [activeCategory]);

    return (
        <div className="shop-page" style={{ padding: '80px 0' }}>
            <div className="container">
                <h1 className="section-title">Shop All Collection</h1>

                <div className="category-filters" style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '15px',
                    marginBottom: '50px',
                    flexWrap: 'wrap'
                }}>
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                            style={{
                                padding: '10px 25px',
                                borderRadius: '30px',
                                border: '1px solid var(--color-primary)',
                                background: activeCategory === cat.id ? 'var(--color-primary)' : 'transparent',
                                color: activeCategory === cat.id ? '#fff' : 'var(--color-primary)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                fontWeight: '500',
                                fontSize: '0.9rem'
                            }}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                <div className="product-grid">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="product-card">
                            <img src={product.image} alt={product.name} className="product-image" />
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p className="product-price">{product.price}</p>
                                <button className="btn-secondary">Add to Cart</button>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <p style={{ textAlign: 'center', marginTop: '50px', color: '#666' }}>
                        No products found in this category.
                    </p>
                )}
            </div>
        </div>
    );
};

export default ShopPage;
