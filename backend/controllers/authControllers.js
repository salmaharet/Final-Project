// controllers/auth.js

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import nodemailer from "nodemailer";
import Auth from "../models/auth.js";

/* ============================================================
   SIGNUP
============================================================ */
export const signup = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validate fields
    if (!username || !email || !password)
      return res.status(400).json({ success: false, message: "All fields required" });

    if (password.length < 6)
      return res.status(400).json({ success: false, message: "Password too short" });

    // Check duplicate
    const userExists = await Auth.findOne({ email });
    const usernameExists = await Auth.findOne({ username });

    if (userExists || usernameExists)
      return res.status(400).json({
        success: false,
        message: userExists ? "Email already used" : "Username already taken",
      });

    // Hash pass
    const hashed = await bcrypt.hash(password, 10);

    // Save
    const user = new Auth({ username, email, password: hashed });
    await user.save();

    res.status(201).json({ success: true, message: "Account created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/* ============================================================
   LOGIN
============================================================ */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate
    if (!email || !password)
      return res.status(400).json({ success: false, message: "All fields required" });

    // Find user
    const user = await Auth.findOne({ email });
    if (!user)
      return res.status(400).json({ success: false, message: "Invalid credentials" });

    // Compare password
    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ success: false, message: "Invalid credentials" });

    // Token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // Cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Response
    res.json({
      success: true,
      message: "Login successful",
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/* ============================================================
   GET LOGGED USER FROM COOKIE
============================================================ */
export const getLoggedUser = async (req, res) => {
  try {
    const user = await Auth.findById(req.user.id).select("-password");
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/* ============================================================
   FORGOT PASSWORD
============================================================ */
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await Auth.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Generate token
    const token = crypto.randomBytes(32).toString("hex");
    user.resetToken = token;
    user.resetTokenExpire = Date.now() + 15 * 60 * 1000;
    await user.save();

    const resetLink = `http://localhost:5173/reset-password/${token}`;

    // Send email
    const transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: "1e748b5fcbb1ed",
        pass: "844efaef62d6be",
      },
    });

    await transport.sendMail({
      from: `"Support" <noreply@example.com>`,
      to: email,
      subject: "Reset Password",
      html: `<p>Reset your password: <a href="${resetLink}">Click here</a></p>`,
    });

    res.json({ message: "Email sent" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ============================================================
   RESET PASSWORD
============================================================ */
export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const user = await Auth.findOne({
      resetToken: token,
      resetTokenExpire: { $gt: Date.now() },
    });

    if (!user)
      return res.status(400).json({ message: "Invalid or expired token" });

    // update password
    const hashed = await bcrypt.hash(password, 10);
    user.password = hashed;
    user.resetToken = undefined;
    user.resetTokenExpire = undefined;

    await user.save();

    res.json({ message: "Password updated" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET all users
export const getAllUsers = async (req, res) => {
  try {
    const users = await Auth.find().select("-password -resetToken -resetTokenExpire");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE user
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await Auth.findByIdAndDelete(id);
    res.json({ success: true, message: "User deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
