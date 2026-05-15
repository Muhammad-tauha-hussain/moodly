import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import cloudinary from "../config/cloudinary.js";

// ✅ Fix #6 — import all related models for cleanup on account delete
import MoodLog from "../models/MoodLog.js";
import JournalEntry from "../models/JourneyModel.js";
import Goal from "../models/Goal.js";
import Reminder from "../models/Reminder.js";

/* ─── Helpers ─────────────────────────────────────────────────────────────── */
const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  avatar: user.avatar,
  preferences: user.preferences,
  role: user.role,
  createdAt: user.createdAt,
});

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// ✅ Fix #9 — stronger password validation: length + uppercase + number
const isStrongPassword = (password) =>
  password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password);

const PASSWORD_HINT =
  "Password must be at least 8 characters and include one uppercase letter and one number.";

// ✅ Fix — extracted reusable Cloudinary upload helper (removes duplication)
const uploadToCloudinary = (fileBuffer) =>
  new Promise((resolve, reject) => {
    cloudinary.v2.uploader
      .upload_stream(
        {
          folder: "moodly/avatars",
          transformation: [{ width: 300, height: 300, crop: "fill" }],
          allowed_formats: ["jpg", "jpeg", "png", "webp"],
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        },
      )
      .end(fileBuffer);
  });

/* ─── REGISTER ────────────────────────────────────────────────────────────── */
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, preferences } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email, and password are required." });
    }

    if (name.trim().length < 2) {
      return res
        .status(400)
        .json({ message: "Name must be at least 2 characters." });
    }

    if (!isValidEmail(email)) {
      return res
        .status(400)
        .json({ message: "Please provide a valid email address." });
    }

    // ✅ Fix #9 — stronger check + meaningful error message
    if (!isStrongPassword(password)) {
      return res.status(400).json({ message: PASSWORD_HINT });
    }

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res
        .status(409)
        .json({ message: "An account with this email already exists." });
    }

    // ✅ Fix — uses shared helper instead of duplicated upload code
    let avatarUrl = "";
    if (req.file) {
      try {
        const result = await uploadToCloudinary(req.file.buffer);
        avatarUrl = result.secure_url;
      } catch (uploadError) {
        console.error("[AVATAR UPLOAD ERROR]", uploadError.message);
        // Don't fail registration if avatar upload fails
      }
    }

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase(),
      password,
      avatar: avatarUrl,
      preferences: {
        theme: preferences?.theme || "light",
        notifications: preferences?.notifications ?? true,
      },
    });

    const token = generateToken(user._id);

    res.status(201).json({
      message: "Account created successfully.",
      user: sanitizeUser(user),
      token,
    });
  } catch (error) {
    console.error("[REGISTER ERROR]", error.message);
    res.status(500).json({ message: "Registration failed. Please try again." });
  }
};

/* ─── LOGIN ───────────────────────────────────────────────────────────────── */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required." });
    }

    if (!isValidEmail(email)) {
      return res
        .status(400)
        .json({ message: "Please provide a valid email address." });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const token = generateToken(user._id);

    res.json({
      message: "Login successful.",
      user: sanitizeUser(user),
      token,
    });
  } catch (error) {
    console.error("[LOGIN ERROR]", error.message);
    res.status(500).json({ message: "Login failed. Please try again." });
  }
};

/* ─── LOGOUT ──────────────────────────────────────────────────────────────── */
export const logoutUser = async (req, res) => {
  // JWT is stateless — logout is handled on the frontend by removing the token.
  // Future improvement: implement a token blacklist here for true server-side invalidation.
  res.status(200).json({ message: "Logout successful." });
};

/* ─── GET PROFILE ─────────────────────────────────────────────────────────── */
export const getMe = async (req, res) => {
  try {
    res.status(200).json({ user: sanitizeUser(req.user) });
  } catch (error) {
    console.error("[GET ME ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch profile." });
  }
};

/* ─── UPDATE PROFILE ──────────────────────────────────────────────────────── */
export const updateProfile = async (req, res) => {
  try {
    const { name, preferences } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found." });

    if (name) {
      if (name.trim().length < 2) {
        return res
          .status(400)
          .json({ message: "Name must be at least 2 characters." });
      }
      user.name = name.trim();
    }

    if (preferences) {
      user.preferences = {
        ...(user.preferences?.toObject?.() || user.preferences),
        ...preferences,
      };
    }

    // ✅ Fix — uses shared helper instead of duplicated upload code
    if (req.file) {
      try {
        const result = await uploadToCloudinary(req.file.buffer);
        user.avatar = result.secure_url;
      } catch (uploadError) {
        console.error("[AVATAR UPDATE ERROR]", uploadError.message);
      }
    }

    await user.save();

    res.json({
      message: "Profile updated successfully.",
      user: sanitizeUser(user),
    });
  } catch (error) {
    console.error("[UPDATE PROFILE ERROR]", error.message, error.stack);
    res.status(500).json({ message: "Profile update failed.", detail: error.message });
  }
};

/* ─── UPDATE PASSWORD ─────────────────────────────────────────────────────── */
export const updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res
        .status(400)
        .json({ message: "Both current and new passwords are required." });
    }

    // ✅ Fix #9 — stronger validation applied here too
    if (!isStrongPassword(newPassword)) {
      return res.status(400).json({ message: PASSWORD_HINT });
    }

    if (currentPassword === newPassword) {
      return res
        .status(400)
        .json({
          message: "New password must be different from current password.",
        });
    }

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found." });

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Current password is incorrect." });
    }

    user.password = newPassword;
    await user.save();

    res.json({ message: "Password updated successfully." });
  } catch (error) {
    console.error("[UPDATE PASSWORD ERROR]", error.message);
    res.status(500).json({ message: "Password update failed." });
  }
};

/* ─── DELETE ACCOUNT ──────────────────────────────────────────────────────── */
// ✅ Fix #6 — deletes ALL user data, not just the User document
// ✅ Fix — requires password confirmation before deletion
export const deleteAccount = async (req, res) => {
  try {
    const { password } = req.body;

    // Require password confirmation to prevent accidental or malicious deletion
    if (!password) {
      return res
        .status(400)
        .json({ message: "Password is required to delete your account." });
    }

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found." });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect password." });
    }

    const userId = req.user._id;

    // Delete all user data in parallel — fast and atomic-ish
    await Promise.all([
      MoodLog.deleteMany({ userId }), // ✅ Fix #6 — clean up mood logs
      JournalEntry.deleteMany({ userId }), // ✅ Fix #6 — clean up journals
      Goal.deleteMany({ userId }), // ✅ Fix #6 — clean up goals
      Reminder.deleteMany({ userId }), // ✅ Fix #6 — clean up reminders
      User.findByIdAndDelete(userId), // ✅ Fix #6 — delete the user last
    ]);

    res.json({
      message: "Account and all associated data deleted successfully.",
    });
  } catch (error) {
    console.error("[DELETE ACCOUNT ERROR]", error.message);
    res.status(500).json({ message: "Failed to delete account." });
  }
};

// ✅ Fix — removed inconsistent default export, all exports are named exports
