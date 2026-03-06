// server/models/User.js
import mongoose from "mongoose";
import bcrypt from "bcrypt";


const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  avatar: { type: String },
  role: { type: String, default: "user", enum: ["user", "admin"] },

  preferences: {
    theme: { type: String, default: "light" },
    notifications: { type: Boolean, default: true }
  },

}, { timestamps: true });

// Hash Password
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};



export default mongoose.model("User", userSchema);
