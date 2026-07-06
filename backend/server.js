const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const workoutRoutes = require("./routes/workouts.js");

dotenv.config();

const app = express(); 

// Middleware
app.use(express.json());

// Logger Middleware
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// Routes
app.use("/api/workouts", workoutRoutes);

// Port
const PORT = process.env.PORT || 4000;

// DB Connect
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on PORT ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log(error.message);
  });




  


  


  