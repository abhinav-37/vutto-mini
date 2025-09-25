let users = [
  {
    id: 1,
    email: 'demo@example.com',
    password: '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/VcSAg/9qm', // password: 'password'
    name: 'Demo User',
    created_at: new Date().toISOString()
  }
];

let bikes = [
  {
    id: 1,
    brand: 'Honda',
    model: 'Activa 6G',
    year: 2022,
    price: 75000,
    kilometers_driven: 8500,
    location: 'Mumbai, Maharashtra',
    image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',
    seller_id: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 2,
    brand: 'Yamaha',
    model: 'FZ-S V3',
    year: 2021,
    price: 95000,
    kilometers_driven: 12000,
    location: 'Delhi, NCR',
    image_url: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500',
    seller_id: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 3,
    brand: 'TVS',
    model: 'Apache RTR 160',
    year: 2020,
    price: 85000,
    kilometers_driven: 15000,
    location: 'Bangalore, Karnataka',
    image_url: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500',
    seller_id: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

let nextUserId = 2;
let nextBikeId = 4;

module.exports = {
  users,
  bikes,
  getNextUserId: () => nextUserId++,
  getNextBikeId: () => nextBikeId++
};
