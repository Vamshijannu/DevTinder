const express = require("express");
const mongoose = require("mongoose");
const Request = require("../models/request");
const User = require("../models/user");
const userRouter = express.Router();
const auth = require("../middlewares/auth");
const {
  SAFE_USER_FIELDS,
  REQUEST_STATUS,
  DEFAULT_PAGE,
  DEFAULT_LIMIT,
  MAX_LIMIT,
} = require("../constants");
userRouter.get("/user/requests/received", auth, async (req, res) => {
  try {
    const fromUserId = req.user._id;

    const requestConnection = await Request.find({
      toUserId: fromUserId,
      status: REQUEST_STATUS.INTERESTED,
    }).populate({
      path: "fromUserId",
      select: "firstName lastName",
    });

    if (!requestConnection.length) {
      return res.json({ message: "No pending requests", data: [] });
    }
    res.json({
      message: "Fetched all pending requests",
      data: requestConnection,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});
userRouter.get("/user/connections", auth, async (req, res) => {
  try {
    const fromUserId = req.user._id;

    const requestConnection = await Request.find({
      toUserId: fromUserId,
      status: REQUEST_STATUS.ACCEPTED,
    }).populate({
      path: "fromUserId",
      select: SAFE_USER_FIELDS,
    });

    if (!requestConnection.length) {
      return res.json({ message: "No connections available", data: [] });
    }
    res.json({
      message: "Fetched all connections",
      data: requestConnection,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});
userRouter.get("/user/feed", auth, async (req, res) => {
  try {
    const fromUserId = req.user._id;
    const page = parseInt(req.query.page, 10) || DEFAULT_PAGE;
    if (page < 1) {
      return res.status(400).json({ message: "Page should start from 1" });
    }
    let limit = parseInt(req.query.limit, 10) || DEFAULT_LIMIT;
    if (limit > MAX_LIMIT) {
      limit = MAX_LIMIT;
    }
    if (limit < 1) {
      limit = 1;
    }
    const skip = (page - 1) * limit;
    const existingRequests = await Request.find({
      $or: [{ fromUserId: fromUserId }, { toUserId: fromUserId }],
    });

    const excludeUserIds = new Set();
    excludeUserIds.add(fromUserId.toString());

    existingRequests.forEach((request) => {
      excludeUserIds.add(request.fromUserId.toString());
      excludeUserIds.add(request.toUserId.toString());
    });

    // Convert Set to Array of ObjectIds for MongoDB query
    const excludeIdsArray = Array.from(excludeUserIds).map(
      (id) => new mongoose.Types.ObjectId(id)
    );

    const feedUsers = await User.find({
      _id: { $nin: excludeIdsArray },
    })
      .select(SAFE_USER_FIELDS)
      .skip(skip)
      .limit(limit);

    if (!feedUsers.length) {
      return res.json({ message: "No users available in feed", data: [] });
    }

    res.json({
      message: "Fetched feed successfully",
      data: feedUsers,
      page: page,
      limit: limit,
      total: feedUsers.length,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

module.exports = userRouter;
