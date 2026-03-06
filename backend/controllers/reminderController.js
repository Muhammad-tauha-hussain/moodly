import Reminder from "../models/Reminder.js";
export const createReminder = async (req, res) => {
  try {
    const { message, time, repeat } = req.body;

  const reminder = await Reminder.create({
    userId: req.user._id,
    message,
    time,
    repeat,
  });

  res.status(201).json(reminder);
  } catch (error) {
    res.status(500).json({ message: error.message });
    
  }
  
};

export const getReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find({ userId: req.user._id });
  res.json(reminders);
  } catch (error) {
    res.status(500).json({ message: error.message });
    
  }
  
};
