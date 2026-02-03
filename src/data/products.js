
import whiteBathImg from '../assets/white_bath_towel.png';
import beigeBathImg from '../assets/beige_bath_sheet.png';
import greyTowelSetImg from '../assets/grey_towel_set.png';
import organicCottonTowelImg from '../assets/organic_cotton_towel.png';

import softGrayHandImg from '../assets/soft_gray_hand.png';
import texturedBeigeHandImg from '../assets/textured_beige_hand.png';
import whiteLuxuryHandImg from '../assets/white_luxury_hand.png';
import waffleWeaveHandImg from '../assets/waffle_weave_hand.png';

import faceClothSetImg from '../assets/face_cloth_set.png';
import bambooFaceTowelImg from '../assets/bamboo_face_towel.png';
import exfoliatingMittImg from '../assets/exfoliating_mitt.png';
import faceSquaresImg from '../assets/face_squares.png';

import linenNapkinsImg from '../assets/linen_napkins.png';
import embroideredNapkinsImg from '../assets/embroidered_napkins.png';
import rusticNapkinsImg from '../assets/rustic_napkins.png';
import holidayNapkinsImg from '../assets/holiday_napkins.png';

import silkCocktailImg from '../assets/silk_cocktail.png';
import monogramNapkinsImg from '../assets/monogram_napkins.png';
import laceNapkinsImg from '../assets/lace_napkins.png';
import geometricNapkinsImg from '../assets/geometric_napkins.png';

import kitchenLinenImg from '../assets/kitchen_linens.png';

export const products = [
    // Bath Towels (Category 1)
    { id: 101, categoryId: 1, name: 'Royal White Bath Towel', price: '$45.00', image: whiteBathImg },
    { id: 102, categoryId: 1, name: 'Plush Beige Bath Sheet', price: '$55.00', image: beigeBathImg },
    { id: 103, categoryId: 1, name: 'Charcoal Grey Towel Set', price: '$85.00', image: greyTowelSetImg },
    { id: 104, categoryId: 1, name: 'Organic Cotton Bath Towel', price: '$48.00', image: organicCottonTowelImg },

    // Hand Towels (Category 2)
    { id: 201, categoryId: 2, name: 'Soft Gray Hand Towel', price: '$22.00', image: softGrayHandImg },
    { id: 202, categoryId: 2, name: 'Textured Beige Hand Towel', price: '$24.00', image: texturedBeigeHandImg },
    { id: 203, categoryId: 2, name: 'White Luxury Hand Towel', price: '$20.00', image: whiteLuxuryHandImg },
    { id: 204, categoryId: 2, name: 'Waffle Weave Hand Towel', price: '$26.00', image: waffleWeaveHandImg },

    // Face Towels (Category 3)
    { id: 301, categoryId: 3, name: 'Gentle Face Cloth Set', price: '$18.00', image: faceClothSetImg },
    { id: 302, categoryId: 3, name: 'Bamboo Face Towel', price: '$15.00', image: bambooFaceTowelImg },
    { id: 303, categoryId: 3, name: 'Exfoliating Face Mitt', price: '$12.00', image: exfoliatingMittImg },
    { id: 304, categoryId: 3, name: 'Soft Cotton Face Squares', price: '$25.00', image: faceSquaresImg },

    // Dinner Napkins (Category 4)
    { id: 401, categoryId: 4, name: 'Classic Linen Napkins', price: '$35.00', image: linenNapkinsImg },
    { id: 402, categoryId: 4, name: 'Embroidered Dinner Set', price: '$45.00', image: embroideredNapkinsImg },
    { id: 403, categoryId: 4, name: 'Rustic Cotton Napkins', price: '$30.00', image: rusticNapkinsImg },
    { id: 404, categoryId: 4, name: 'Holiday Red Napkins', price: '$32.00', image: holidayNapkinsImg },

    // Cocktail Napkins (Category 5)
    { id: 501, categoryId: 5, name: 'Silk Cocktail Napkins', price: '$40.00', image: silkCocktailImg },
    { id: 502, categoryId: 5, name: 'Monogrammed Coasters', price: '$28.00', image: monogramNapkinsImg },
    { id: 503, categoryId: 5, name: 'Lace Edge Napkins', price: '$34.00', image: laceNapkinsImg },
    { id: 504, categoryId: 5, name: 'Modern Geometric Napkins', price: '$30.00', image: geometricNapkinsImg },

    // Kitchen Linens (Category 6)
    { id: 601, categoryId: 6, name: 'Chef Stripe Towel', price: '$18.00', image: kitchenLinenImg },
    { id: 602, categoryId: 6, name: 'Waffle Knit Dish Cloth', price: '$16.00', image: kitchenLinenImg },
    { id: 603, categoryId: 6, name: 'Heavy Duty Drying Towel', price: '$20.00', image: kitchenLinenImg },
    { id: 604, categoryId: 6, name: 'Patterned Tea Towel', price: '$15.00', image: kitchenLinenImg },
];

export const getProductsByCategory = (catId) => products.filter(p => p.categoryId === Number(catId));
