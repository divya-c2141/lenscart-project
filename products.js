const products = [
    {
        id: '1',
        name: 'Classic Aviators',
        price: 149.99,
        category: 'sunglasses',
        description: 'The timeless aviator design, updated with a lightweight metal frame and polarized lenses for superior glare reduction. Perfect for any occasion.',
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=60',
        tryOnImage: 'https://i.ibb.co/bX1h32j/aviators-try-on.png',
        thumbnails: [
            'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=60',
            'https://images.unsplash.com/photo-1574169282993-6141a23725b8?auto=format&fit=crop&w=500&q=60',
            'https://images.unsplash.com/photo-1607969943194-4a35342f1df7?auto=format&fit=crop&w=500&q=60'
        ],
        reviews: [
            { rating: 5, text: 'Absolutely love these! So stylish and comfortable.' },
            { rating: 4, text: 'Great quality for the price. The polarization is excellent.' }
        ]
    },
    {
        id: '2',
        name: 'Modern Wayfarers',
        price: 129.99,
        category: 'sunglasses',
        description: 'A modern take on a classic style. These wayfarers feature a sleek matte finish and durable acetate frame, combining style with all-day comfort.',
        image: 'https://images.unsplash.com/photo-1625591342321-419944594a78?auto=format&fit=crop&w=500&q=60',
        tryOnImage: 'https://i.ibb.co/d2d3v5T/wayfarer-try-on.png',
        thumbnails: [
            'https://images.unsplash.com/photo-1625591342321-419944594a78?auto=format&fit=crop&w=500&q=60',
            'https://images.unsplash.com/photo-1563245372-f21724489024?auto=format&fit=crop&w=500&q=60',
            'https://images.unsplash.com/photo-1555952494-033f140b095d?auto=format&fit=crop&w=500&q=60'
        ],
        reviews: [
            { rating: 5, text: 'My new favorite sunglasses. They fit perfectly.' }
        ]
    },
    {
        id: '3',
        name: 'Scholarly Frames',
        price: 99.99,
        category: 'glasses',
        description: 'Look sharp and sophisticated with these scholarly frames. The round lenses and lightweight design make them ideal for reading and daily wear.',
        image: 'https://images.unsplash.com/photo-1574258465995-26a79a27d1f3?auto=format&fit=crop&w=500&q=60',
        tryOnImage: 'https://i.ibb.co/W2yW2Tj/scholarly-try-on.png',
        thumbnails: [
            'https://images.unsplash.com/photo-1574258465995-26a79a27d1f3?auto=format&fit=crop&w=500&q=60',
            'https://images.unsplash.com/photo-1543610382-628d22943533?auto=format&fit=crop&w=500&q=60',
            'https://images.unsplash.com/photo-1572635148818-b5b0b7a2b3d7?auto=format&fit=crop&w=500&q=60'
        ],
        reviews: [
            { rating: 5, text: 'So many compliments on these frames!' },
            { rating: 4, text: 'Very light and comfortable for long workdays.' }
        ]
    },
    {
        id: '4',
        name: 'Minimalist Rimless',
        price: 199.99,
        category: 'glasses',
        description: 'For those who prefer a barely-there look, these minimalist rimless glasses offer a sophisticated and lightweight solution without compromising on style.',
        image: 'https://images.unsplash.com/photo-1614715838552-42f36b25c8b4?auto=format&fit=crop&w=500&q=60',
        tryOnImage: 'https://i.ibb.co/R4Y9g5v/rimless-try-on.png',
        thumbnails: [
            'https://images.unsplash.com/photo-1614715838552-42f36b25c8b4?auto=format&fit=crop&w=500&q=60',
            'https://images.unsplash.com/photo-1572635148818-b5b0b7a2b3d7?auto=format&fit=crop&w=500&q=60',
            'https://images.unsplash.com/photo-1543610382-628d22943533?auto=format&fit=crop&w=500&q=60'
        ],
        reviews: []
    },
    {
        id: '5',
        name: 'Daily Comfort Lenses',
        price: 45.00,
        category: 'lenses',
        description: 'A 30-day supply of our ultra-hydrating daily contact lenses. Designed for maximum comfort from morning to night.',
        image: 'https://images.unsplash.com/photo-1631729367462-5b5e6833b135?auto=format&fit=crop&w=500&q=60',
        tryOnImage: null, // No try-on for lenses
        thumbnails: [
            'https://images.unsplash.com/photo-1631729367462-5b5e6833b135?auto=format&fit=crop&w=500&q=60',
            'https://images.unsplash.com/photo-1587542191332-8c1605777399?auto=format&fit=crop&w=500&q=60'
        ],
        reviews: [
            { rating: 5, text: 'The most comfortable daily lenses I have ever tried.' }
        ]
    },
    {
        id: '6',
        name: 'Sport Performance Wrap',
        price: 179.99,
        category: 'sunglasses',
        description: 'Engineered for athletes, these wrap-around sunglasses provide full coverage and a secure fit, ensuring they stay in place during any activity.',
        image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=60',
        tryOnImage: 'https://i.ibb.co/yQYxV4Q/sport-try-on.png',
        thumbnails: [
            'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=500&q=60',
            'https://images.unsplash.com/photo-1593642702821-c8871403a5d3?auto=format&fit=crop&w=500&q=60'
        ],
        reviews: [
            { rating: 5, text: 'Perfect for running and cycling. They don\'t budge!' }
        ]
    }
];
