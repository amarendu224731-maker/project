const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const tasksRouter = require('./routes/tasks');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// connect to MongoDB
connectDB();

// routes
app.use('/api/tasks', tasksRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
