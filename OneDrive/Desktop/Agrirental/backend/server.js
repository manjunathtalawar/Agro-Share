const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Load env vars
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// app.use('/api/users', require('./routes/userRoutes'));
// app.use('/api/equipment', require('./routes/equipmentRoutes'));
// app.use('/api/bookings', require('./routes/bookingRoutes'));

app.get('/', (req, res) => {
  res.send('AgroShare API is running...');
});

const PORT = process.env.PORT || 5000;

// Connect to Database
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/agroshare')
  .then(() => {
    console.log('MongoDB Connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('Database connection error:', err);
    // Even if DB fails, start server for basic API testing if needed
    // app.listen(PORT, () => console.log(`Server running on port ${PORT} (DB not connected)`));
  });
