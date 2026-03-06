import Goal from "../models/Goal.js";

// CREATE GOAL
export const createGoal = async (req, res) => {
  try {
    const { title, description } = req.body;


  const goal = await Goal.create({
    userId: req.user._id,
    title,
    description,
  });

  res.status(201).json(goal);
  } catch (error) {
    res.status(409).json({ message: error.message });
  }
  
};

// GET GOALS
export const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ userId: req.user._id });
  res.json(goals);
  } catch (error) {
    res.status(404).json({ message: error.message });
    
  }
  
};

// UPDATE GOAL
export const updateGoal = async (req, res) => {
  try {
     const goal = await Goal.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    req.body,
    { new: true }
  );

  res.json(goal);
  } catch (error) {
    res.status(404).json({ message: error.message });
    
  }
 
};
