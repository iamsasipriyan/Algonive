const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  priority: {
    type: String,
    enum: ["Low", "Medium", "High"],
    default: "Medium",
  },
  status: {
    type: String,
    enum: ["Pending", "Working", "Completed"],
    default: "Pending",
  },

  // ✅ ADD THIS
  dueDate: {
    type: Date,
    default: null,
  },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Member",
      default: null
    }
}, { timestamps: true });

module.exports = mongoose.model("Task", TaskSchema);
