import mongoose from "mongoose";

const authSchema = new mongoose.Schema({
  username: String,
  email: { type: String, required: true, unique: true },
  password: String,
  resetToken: String,
  resetTokenExpire: Date,
  // add profile reference
  profile: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Profile",
  },
});

export default mongoose.model("Auth", authSchema);
