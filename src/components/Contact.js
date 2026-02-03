
import React, { useEffect } from 'react';

const Contact = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for reaching out! We will get back to you soon.');
    };

    return (
        <div className="contact-page" style={{ padding: '80px 0' }}>
            <div className="container">
                <h1 className="section-title">Get in Touch</h1>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', marginTop: '60px' }}>
                    <div className="contact-info">
                        <h2 style={{ marginBottom: '20px', color: 'var(--color-primary)' }}>Contact Details</h2>
                        <p style={{ marginBottom: '30px', color: '#666', lineHeight: '1.6' }}>
                            Have questions about our collection or need help with an order? Our team is here to assist you.
                        </p>

                        <div style={{ marginBottom: '20px' }}>
                            <strong>Address:</strong>
                            <p style={{ color: '#666' }}>123 Weaver's Lane, Linen District<br />Solapur, Maharashtra 413001</p>
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <strong>Email:</strong>
                            <p style={{ color: '#666' }}>hello@ambarkartowels.com</p>
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <strong>Phone:</strong>
                            <p style={{ color: '#666' }}>+91 98765 43210</p>
                        </div>

                        <div style={{ marginTop: '40px' }}>
                            <strong>Business Hours:</strong>
                            <p style={{ color: '#666' }}>Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 10:00 AM - 4:00 PM</p>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <form onSubmit={handleSubmit} style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                            <div style={{ marginBottom: '20px' }}>
                                <label htmlFor="name" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                                    placeholder="John Doe"
                                />
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    required
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem' }}
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div style={{ marginBottom: '30px' }}>
                                <label htmlFor="message" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Your Message</label>
                                <textarea
                                    id="message"
                                    rows="5"
                                    required
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '1rem', resize: 'vertical' }}
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
