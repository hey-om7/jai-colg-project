
import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-links">
                    <a href="#privacy">Privacy Policy</a>
                    <a href="#terms">Terms of Service</a>
                    <a href="#returns">Returns</a>
                </div>
                <p style={{ marginTop: '20px', fontSize: '0.9rem', color: '#888' }}>
                    &copy; {new Date().getFullYear()} AmbarkarTowels. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
