import User from "../models/User.js"

// ✅ Reuse the same sanitizeUser function as authController
const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  preferences: user.preferences,
  role: user.role,
  createdAt: user.createdAt,
});

export const updatePreferences = async (req, res) => {
  try {
    const { theme, notifications, compactMode, animations, soundEffects, defaultMoodView, journalEditor, autoSave } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (theme !== undefined)           user.preferences.theme = theme;
    if (notifications !== undefined)   user.preferences.notifications = notifications;
    if (compactMode !== undefined)     user.preferences.compactMode = compactMode;
    if (animations !== undefined)      user.preferences.animations = animations;
    if (soundEffects !== undefined)    user.preferences.soundEffects = soundEffects;
    if (defaultMoodView !== undefined) user.preferences.defaultMoodView = defaultMoodView;
    if (journalEditor !== undefined)   user.preferences.journalEditor = journalEditor;
    if (autoSave !== undefined)        user.preferences.autoSave = autoSave;

    user.markModified('preferences');
    await user.save();

    res.json({
      message: "Preferences updated successfully.",
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("[UPDATE PREFERENCES ERROR]", error.message);
    res.status(500).json({ message: "Failed to update preferences." });
  }
};
