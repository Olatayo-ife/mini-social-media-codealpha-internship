const express = require('express');
const path = require('path');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const sequelize = require('../database/connection');
const initModels = require('./models/initModels');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const postRoutes = require('./routes/posts');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/public', express.static(path.join(__dirname, '..', 'public')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

app.get('/', (req, res) => {
  res.send({message: 'Mini Social API (MySQL) is running'});
});

// Initialize models and sync DB, then start server
initModels();

sequelize.sync({ alter: true }).then(() => {
  app.listen(PORT, () => console.log('Server running on port', PORT));
}).catch(err => {
  console.error('Failed to sync DB:', err);
});
