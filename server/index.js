const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());


// Routes
const achievementRoutes = require('./routes/achievements');
app.use('/api/achievements', achievementRoutes);

app.get('/', (req, res) => {
    res.send('Department Wise Achievement Tracker API');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});