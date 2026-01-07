import Profile from "../models/profile.js";
import fs from "fs";
import path from "path";

// Get profile of logged-in user
export const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) {
      // Create empty profile if not exists
      profile = await Profile.create({ userId: req.user._id });
    }
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update profile (phone, bio, avatar)
export const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    const { phone, bio } = req.body;

    if (phone) profile.phone = phone;
    if (bio) profile.bio = bio;

    // Handle avatar upload
    if (req.file) {
      // Remove old avatar if exists
      if (profile.avatar && fs.existsSync(path.join("uploads", profile.avatar))) {
        fs.unlinkSync(path.join("uploads", profile.avatar));
      }
      profile.avatar = req.file.filename;
    }

    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
