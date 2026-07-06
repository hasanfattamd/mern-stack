const Workout = require("../models/workout.model.js");
const mongoose = require("mongoose");

// GET all workouts
const getAllWorkouts = async (req, res) => {
  const workouts = await Workout.find();
  res.status(200).json(workouts);
};

// GET single workout
const getAWorkout = async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).json({ message: "Invalid" });
  const workout = await Workout.findById(id);
  if (!workout) return res.status(404).json({ message: "Workout not found" });
  res.status(200).json(workout);
};

// Create new workout
const createNewWorkout = async (req, res) => {
  const { title, reps, load } = req.body;
  try {
    const workout = await Workout.create({
      title,
      reps,
      load,
    });
    res.status(201).json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
// Delete a workout
const deleteAWorkout = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).json({ message: "Invalid" });
  const workout = await Workout.findOneAndDelete({ _id: id });
  if (!workout) return res.status(404).json({ message: "Workout not found" });
  res.status(200).json(workout);
};
// Update a workout
const updateAWorkout = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id))
    return res.status(404).json({ message: "Invalid" });
  const workout = await Workout.findOneAndUpdate(
    { _id: id },
    {
      ...req.body,
    },
  );
  if (!workout) return res.status(404).json({ message: "Workout not found" });
  res.status(200).json(workout);
};

module.exports = {
  createNewWorkout,
  getAllWorkouts,
  getAWorkout,
  deleteAWorkout,
  updateAWorkout,
};
