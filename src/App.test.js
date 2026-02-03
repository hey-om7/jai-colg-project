import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import App from './App';

test('renders AmbarkarTowels brand', () => {
    render(
        <MemoryRouter>
            <App />
        </MemoryRouter>
    );
    const linkElements = screen.getAllByText(/AmbarkarTowels/i);
    expect(linkElements.length).toBeGreaterThan(0);
});

test('renders hero section', () => {
    render(
        <MemoryRouter>
            <App />
        </MemoryRouter>
    );
    const heroText = screen.getByText(/Experience True Luxury/i);
    expect(heroText).toBeInTheDocument();
});
