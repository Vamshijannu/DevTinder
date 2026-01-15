const express = require("express");
const User = require("../models/user");
const profileRouter = express.Router();
const auth = require("../middlewares/auth");
const {
  validateProfileEdit,
  validateResetPassword,
} = require("../utils/validation");
const bcrypt = require("bcrypt");

profileRouter.get("/feed", auth, async (req, res) => {
  try {
    const users = await User.find({});
    if (users && users.length > 0) {
      return res.json({ message: "Feed route", users });
    }
    return res.json({ message: "Feed route", users: [] });
  } catch (error) {
    res.status(500).json({ message: "Feed Failed", error: error.message });
  }
});

profileRouter.get("/profile/view", auth, async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "Profile route", user });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching profile", error: error.message });
  }
});

profileRouter.patch("/profile/update", auth, async (req, res) => {
  try {
    validateProfileEdit(req);
    const userId = req.user._id;
    const { photoUrl, age, gender, skills } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update only the fields that are provided
    if (req.body.firstName !== undefined) {
      user.firstName = req.body.firstName;
    }
    if (req.body.lastName !== undefined) {
      user.lastName = req.body.lastName;
    }
    if (photoUrl !== undefined) {
      user.photoUrl = photoUrl;
    }
    if (age !== undefined) {
      user.age = age;
    }
    if (gender !== undefined) {
      // Normalize gender to match schema enum
      const normalizedGender = gender.charAt(0).toUpperCase() + gender.slice(1).toLowerCase();
      if (normalizedGender === "Other") {
        user.gender = "Others";
      } else {
        user.gender = normalizedGender;
      }
    }
    if (skills !== undefined) {
      user.skills = skills;
    }

    await user.save();

    res.json({
      message: `${user.firstName} Profile updated successfully`,
      data: user,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating profile", error: error.message });
  }
});

profileRouter.patch("/profile/resetPassword", auth, async (req, res) => {
  try {
    validateResetPassword(req);
    const userId = req.user._id;
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const isValid = await bcrypt.compare(oldPassword, user.password);
    if (!isValid) {
      return res.status(400).json({ message: "Old password is incorrect" });
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);
    user.password = passwordHash;
    await user.save();

    res.json({
      message: "Password reset successfully",
    });
  } catch (error) {
    res
      .status(400)
      .json({ message: "Error resetting password", error: error.message });
  }
});

module.exports = profileRouter;
