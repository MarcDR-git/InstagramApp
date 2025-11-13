// models/User.js
import mongoose from "mongoose";
import crypto from "crypto";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  salt: { type: String, required: true },
  data_registre: { type: Date, default: Date.now },

  name: { type: String, default: "" },
  description: { type: String, default: "" },
  profileImage: { type: String, default: "/avatars/avatar1.png" },

  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
});

userSchema.methods.verifyPassword = function (password) {
  const hash = crypto
    .pbkdf2Sync(password, this.salt, 100000, 64, "sha512")
    .toString("hex");
  return this.passwordHash === hash;
};

const User = mongoose.model("User", userSchema);
export default User; // ✅ export default para ESM
