// Dependencies
const express = require('express');
const bodyParser = require('body-parser');

// Database Models
const db = require("./models/");

// Import Routes
const authRouter = require("./routes/auth.route");
const megatronRouter = require('./routes/megatron.routes');
const dataRouter = require('./routes/data_paths.route');
const mapsRouter = require('./routes/maps.route');

// Load External Variables in Environment
const dotenv = require('dotenv')
dotenv.config()

// Build Express App
const app = express();

// CORS
const cors = require('cors');
app.use(cors());

const PORT = process.env.PORT;
const IP = process.env.IP;

// Enables receiving Body in Requests, otherwise body is empty
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Routes
app.use('/api/v1/auth/', authRouter);
app.use('/api/v1/megatron/', megatronRouter);
app.use('/api/v1/data/', dataRouter);
app.use('/api/v1/maps/', mapsRouter);

// Synchronize Database
db.sequelize
  .sync()
  .then(() => {
    console.log("Database Connection: Succesfull");
  })
  .catch((error) => {
    console.log("An Error occurred connecting to the database", error);
  });

// Use specified port to run the application
app.listen(PORT, IP, () => console.log(`Express app running on port ${PORT}!`));
