require('dotenv').config()
const express = require('express')
const app = express()
const cors = require('cors');

const authRoute = require('./route/Auth');
const taskRoute = require('./route/Task');
const teamRoute = require('./route/Team');
const PORT = process.env.PORT || 1000
const connectDB = require('./connect/db')
const bodyparser = require('body-parser')

connectDB();
app.use(bodyparser.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors());

app.get('/', async (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Server is running"
    });
})

app.use('/auth', authRoute);
app.use('/tasks', taskRoute);      // <- added
app.use('/teams', teamRoute);      // <- added

app.listen(PORT, () => console.log(`Server Running on PORT ${PORT}`))