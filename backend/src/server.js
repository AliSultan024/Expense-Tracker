require('dotenv').config();
const express = require('express');
const cors = require('cors');


const transactionRoutes = require('./routes/transactionRoutes');
const authRoutes = require('./routes/authRoute');

const app = express();

app.use(cors());
app.use(express.json());

// Mount routers
app.use('/', authRoutes);
app.use('/transactions', transactionRoutes);



const PORT = process.env.PORT || 5000; 
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
