const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    toUserId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    status: {
      type: String,
      enum: {
        values: ["interested", "ignored", "accepted", "rejected"],
        message: "{VALUE} is invalid",
      },
      required: true,
    },
  },
  { timestamps: true }
);

requestSchema.index({ fromUserId: 1, toUserId: 1 }, { unique: true });

// For .save()
requestSchema.pre("save", async function () {
  if (this.fromUserId?.equals(this.toUserId)) {
    throw new Error("cannot send request to self");
  }
});

// For update queries
requestSchema.pre(["updateOne", "findOneAndUpdate"], function () {
  const update = this.getUpdate();
  if (update?.fromUserId?.equals(update?.toUserId)) {
    throw new Error("cannot send request to self");
  }
});

const Request = new mongoose.model("Request", requestSchema);
module.exports = Request;
