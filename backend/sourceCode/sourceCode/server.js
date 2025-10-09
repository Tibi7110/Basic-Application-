const express = require("express");
const AppRoutes = require('./routes/index')
const DatabaseService = require('./services/database.service')
const cors = require("cors")

require('./config/restaurants')

const dotenv = require('dotenv')
dotenv.config();

const app = express();
const port = 3000;

app.use(cors("*"));
app.use(express.json());
app.use('/api', AppRoutes);


app.get("/", (req, res) => {
  res.send("Welcome to Proiect Summer School 2025");
});

app.listen(port, async () => {
  console.log(`Server is running on http://localhost:${port}`);
  await DatabaseService.connectToMongoDB()
});

