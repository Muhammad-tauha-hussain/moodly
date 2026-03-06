
import JournalEntry from "../models/JourneyModel.js";

// CREATE JOURNAL
export const createJournal = async (req, res) => {
  try {
      const { title, content, moodTag, isPrivate } = req.body;

  const journal = await JournalEntry.create({
    userId: req.user._id,
    title,
    content,
    moodTag,
    isPrivate,
  });

  res.status(201).json(journal);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }

};

// GET JOURNALS
export const getJournals = async (req, res) => {
  try {
    const journals = await JournalEntry.find({
    userId: req.user._id,
  }).sort({ createdAt: -1 });

  res.json(journals);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
  
};

// DELETE JOURNAL
export const deleteJournal = async (req, res) => {
  try {
    await JournalEntry.findOneAndDelete({
    _id: req.params.id,
    userId: req.user._id,
  });

  res.json({ message: "Journal deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
  
};
