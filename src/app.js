const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoutes'); // 👈 Import Router Auth

const app = express();

// Middleware Utama
app.use(cors({
  origin: ['https://bppmhkp.online', 'http://localhost:5173', 'http://192.168.9.151:5173'], // URL frontend React Anda
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health Check Route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'API BPPMHKP Backend Running...' });
});

// API Routes Prefix
app.use('/auth', authRoutes); // 👈 Daftarkan ke prefix /api/auth

module.exports = app;
