const jwt = require('jsonwebtoken');
const express = require('express');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const mongoose = require('mongoose');
const multer = require('multer');
const authRoutes = require('./Routes/authRoutes')
const dotenv = require('dotenv');
dotenv.config();

mongoose.connect('mongodb+srv://pallabdas1507:1234@cluster0.hm4isve.mongodb.net/ExpenseTracker').then(() => {
    console.log("MongoDB Connected!!");
}).catch((error) => {
    console.log("Database connection error is:- ", error);
})

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api", authRoutes)
app.use("/uploads", express.static('Uploads'))

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log("--------Server runs on 3000--------");
})



