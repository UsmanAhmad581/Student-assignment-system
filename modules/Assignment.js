const mongoose = require("mongoose");

// The schema describes what one assignment looks like in the database
const assignmentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  deadline: {
    type: Date,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false, // a new assignment is pending
  },
});

// Create the model from the schema
const Assignment = mongoose.model("Assignment", assignmentSchema);

// Export the model so other files can use it
module.exports = Assignment;
