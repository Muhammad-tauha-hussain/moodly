import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true,          // ✅ Fix — index for admin name search
    },
    email: {
      type: String,
      required: true,
      unique: true,         // unique already creates an index
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    avatar: {
      type: String,
      default: "",
    },
    role: {
      type: String,
      default: "user",
      enum: ["user", "admin"],
    },
    isBanned: {             // ✅ Fix — added missing field needed by adminController
      type: Boolean,
      default: false,
    },
    preferences: {
      theme:           { type: String,  default: "light" },
      notifications:   { type: Boolean, default: true },
      compactMode:     { type: Boolean, default: false },
      animations:      { type: Boolean, default: true },
      soundEffects:    { type: Boolean, default: false },
      defaultMoodView: { type: String,  default: "calendar" },
      journalEditor:   { type: String,  default: "rich" },
      autoSave:        { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

export default mongoose.model("User", userSchema);