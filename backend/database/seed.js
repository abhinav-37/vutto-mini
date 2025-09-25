const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Bike = require('../models/Bike');

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    const hashedPassword = await bcrypt.hash('password', 12);
    
    const demoUser = await User.create({
      email: 'demo@example.com',
      password: hashedPassword,
      name: 'Demo User'
    });

    console.log('Demo user created:', demoUser.email);

    const bikes = [
      {
        brand: 'Honda',
        model: 'Activa 6G',
        year: 2022,
        price: 75000,
        kilometers_driven: 8500,
        location: 'Mumbai, Maharashtra',
        image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',
        seller_id: demoUser.id
      },
      {
        brand: 'Yamaha',
        model: 'FZ-S V3',
        year: 2021,
        price: 95000,
        kilometers_driven: 12000,
        location: 'Delhi, NCR',
        image_url: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=500',
        seller_id: demoUser.id
      },
      {
        brand: 'TVS',
        model: 'Apache RTR 160',
        year: 2020,
        price: 85000,
        kilometers_driven: 15000,
        location: 'Bangalore, Karnataka',
        image_url: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500',
        seller_id: demoUser.id
      }
    ];

    for (const bikeData of bikes) {
      const bike = await Bike.create(bikeData);
      console.log(`Bike created: ${bike.brand} ${bike.model}`);
    }

    console.log('Database seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

if (require.main === module) {
  require('dotenv').config();
  seedDatabase()
    .then(() => {
      console.log('Seeding finished');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seeding failed:', error);
      process.exit(1);
    });
}

module.exports = { seedDatabase };
