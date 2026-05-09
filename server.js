const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Expert = require('./models/Expert');
const Booking = require('./models/Booking');

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PATCH']
  }
});

app.use(cors());
app.use(express.json());

app.set('io', io);

app.use('/api/experts', require('./routes/expertRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));

app.use(require('./middlewares/errorHandler'));

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 5000;

const seedData = async () => {
  const count = await Expert.countDocuments();
  if (count === 0) {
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
    await Expert.insertMany(experts);
    console.log('Database seeded with experts.');
  }
};

const startServer = async () => {
  await connectDB();
  await seedData();
  
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
