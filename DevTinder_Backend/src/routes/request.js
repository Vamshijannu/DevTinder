const express = require("express");
const Request = require("../models/request");
const User = require("../models/user");
const requestRouter = express.Router();
const auth = require("../middlewares/auth");
const mongoose = require("mongoose");
const { REQUEST_STATUS } = require("../constants");

requestRouter.post(
  "/request/send/:status/:toUserId",
  auth,
  async (req, res) => {
    try {
      const status = req.params.status;

      const allowStatus = [REQUEST_STATUS.IGNORED, REQUEST_STATUS.INTERESTED];
      if (!allowStatus.includes(status)) {
        return res.status(400).json({ message: `${status} is not allowed` });
      }
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId;

      // Check if fromUserId and toUserId are valid mongoose ObjectIds
      if (!mongoose.Types.ObjectId.isValid(toUserId)) {
        return res.status(400).json({ message: "Invalid toUserId" });
      }
      if (!mongoose.Types.ObjectId.isValid(fromUserId)) {
        return res.status(400).json({ message: "Invalid fromUserId" });
      }

      // Prevent sending a request to self
      if (fromUserId.toString() === toUserId.toString()) {
        return res
          .status(400)
          .json({ message: "Cannot send request to yourself" });
      }

      const toUserExists = await User.findById(toUserId);
      if (!toUserExists) {
        return res.status(404).json({ message: "User doesn't exist" });
      }

      const existingRequest = await Request.find({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: fromUserId },
        ],
      });
      if (existingRequest && existingRequest.length) {
        return res.status(400).json({ message: "Connection already exists" });
      }
      const connectionRequest = new Request({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequest.save();

      res.status(201).json({
        message: "Connection request sent successfully",
        data: data,
      });
    } catch (error) {
      res
        .status(500)
        .json({ message: "Internal server error", error: error.message });
    }
  }
);
requestRouter.post("/request/review/:status/:id", auth, async (req, res) => {
  try {
    const status = req.params.status;

    const allowStatus = [REQUEST_STATUS.ACCEPTED, REQUEST_STATUS.REJECTED];
    if (!allowStatus.includes(status)) {
      return res.status(400).json({ message: `${status} is not allowed` });
    }
    const userId = req.user._id;
    const requestConnectionId = req.params.id;

    // Check if fromUserId and toUserId are valid mongoose ObjectIds
    if (!mongoose.Types.ObjectId.isValid(requestConnectionId)) {
      return res.status(400).json({ message: "Invalid toUserId" });
    }
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const request = await Request.findOne({
      _id: requestConnectionId,
      status: REQUEST_STATUS.INTERESTED,
      toUserId: userId,
    });
    if (!request) {
      return res.status(404).json({
        message: "Request not found or already processed",
      });
    }
      const data = await Request.findOneAndUpdate(
        { _id: requestConnectionId },
        { $set: { status: status } },
        { new: true } // return updated doc
      );
      if (!data) {
        return res.status(400).json({ message: "Connection doesn't exist" });
      }

      res.json({
        message: `Connection request ${status}`,
        data: data,
      });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});
requestRouter.get("/request/list", auth, async (req, res) => {
  try {
    const userId = req.user._id;

    // Check if userId is valid mongoose ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const allRequests = await Request.find({ toUserId: userId });

    // Return 200 with empty array if no requests found (not an error)
      res.status(200).json({
        message: `Successfully fetched all requests`,
        data: allRequests,
      });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

module.exports = requestRouter;
