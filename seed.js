const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Expert = require('./models/Expert');
const Booking = require('./models/Booking');

dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const experts = [
  {
    name: 'Dr. Alice Smith',
    category: 'Software Engineering',
    experience: 10,
    rating: 4.9,
    bio: 'Former Staff Engineer at Google with 10 years of experience building scalable backend systems.',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    name: 'John Doe',
    category: 'Product Management',
    experience: 8,
    rating: 4.7,
    bio: 'Product Leader specializing in 0 to 1 SaaS products.',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    name: 'Emily Chen',
    category: 'Data Science',
    experience: 5,
    rating: 4.8,
    bio: 'Machine Learning Engineer at Meta, passionate about AI and Predictive Analytics.',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    name: 'Michael Brown',
    category: 'UI/UX Design',
    experience: 12,
    rating: 5.0,
    bio: 'Award-winning designer helping startups create intuitive and beautiful user interfaces.',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

const seedDB = async () => {
  try {
    await Expert.deleteMany();
    await Booking.deleteMany();
    
    await Expert.insertMany(experts);
    console.log('Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedDB();
