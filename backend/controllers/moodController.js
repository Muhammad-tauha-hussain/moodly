import MoodLog from "../models/MoodLog.js";

// CREATE MOOD
export const createMood = async (req, res) => {
  try {
    const { mood, note, triggers, activities } = req.body;

  const moodLog = await MoodLog.create({
    userId: req.user._id,
    mood,
    note,
    triggers,
    activities,
  });

  res.status(201).json(moodLog);
  } catch (error) {
    res.status(400).json({ error: error.message });
    
  }
  
};

// GET USER MOODS
export const getMoods = async (req, res) => {
  try {
    const moods = await MoodLog.find({ userId: req.user._id }).sort({
    createdAt: -1,
  });

  res.json(moods);
  } catch (error) {
    res.status(400).json({ error: error.message });
    
  }
  
};

// DELETE MOOD
export const deleteMood = async (req, res) => {
  try {
    await MoodLog.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  res.json({ message: "Mood deleted" });
  } catch (error) {
    
    res.status(400).json({ error: error.message });
  }
  
};
