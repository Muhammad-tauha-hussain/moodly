import User from "../models/User.js"

export const updatePreferences = async (req, res) => {
  try {
    const { theme, notifications } = req.body;

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (theme) user.preferences.theme = theme;
    if (notifications !== undefined)
      user.preferences.notifications = notifications;

    await user.save();

    res.json({
      message: "Preferences updated",
      preferences: user.preferences,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
