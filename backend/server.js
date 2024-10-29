// defining needed modules
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/maintenance', require('./routes/maintenanceRoutes'));
app.use('/api/equipments', require('./routes/equipmentRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB connection error:", err));

// sets up a GET rout at the root URL that responds with 'API is running...' to confirm that the server is active.
app.get('/', (req, res) => {
    res.send("API is running...");
});

// starts the server and listsens on the the specified PORT, logging a message when it's successfully running.
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


