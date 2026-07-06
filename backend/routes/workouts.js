const express = require("express");
const {
  createNewWorkout,
  getAllWorkouts,
  getAWorkout,
  deleteAWorkout,
  updateAWorkout,
} = require("../controllers/workout.controller.js");

const router = express.Router();

// Get all workouts
router.get("/", getAllWorkouts);

// GET a Single workout
router.get("/:id", getAWorkout);

// POST a new workout
router.post("/", createNewWorkout);

// DELETE a workout
router.delete("/:id", deleteAWorkout);

// UPDATE a workout
router.patch("/:id", updateAWorkout);

module.exports = router;
