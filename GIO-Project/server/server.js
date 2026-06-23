require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const apiRoutes = require('./routes/api');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(morgan('dev'));

// Static Frontend Files
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api', apiRoutes);

// Database Connection (Mock or Real)
// Since this is a graduation project, we'll try to connect to a local MongoDB
// If MongoDB is not running locally, the app will still work but won't save to DB.
const DB_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gio_therapy';

mongoose.connect(DB_URI)
  .then(() => console.log('✅ Connected to MongoDB successfully'))
  .catch(err => console.log('⚠️ MongoDB Connection Error (Proceeding without DB):', err.message));

// Removed catch-all static route. Frontend runs separately via Vite during dev.

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`🌍 Frontend is accessible at http://localhost:${PORT}`);
  console.log(`🔌 API is running at http://localhost:${PORT}/api`);
});
