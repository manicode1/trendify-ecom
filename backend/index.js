import orderRoutes from "./routes/order.js";
app.use("/api/order", orderRoutes);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// ✅ Add order route here
const orderRoutes = require('./routes/orderRoutes');
app.use('/api/orders', orderRoutes);

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/trendify')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
