// Load the variables from the .env file into process.env
require("dotenv").config();

const express = require("express");
const path = require("path"); // built into Node.js, no installation needed
const connectDB = require("./modules/db");
const assignmentRoutes = require("./modules/assignmentRoutes");

const app = express();
const PORT = 3000;

// Connect to the database
connectDB();

// Use EJS to create the HTML pages, which are stored in the views folder
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware: read data sent by HTML forms into req.body
app.use(express.urlencoded({ extended: true }));

// Middleware: serve files such as CSS from the public folder
app.use(express.static(path.join(__dirname, "public")));

// Home route: the dashboard lives at /assignments, so send the student there
app.get("/", (req, res) => {
  res.redirect("/assignments");
});

// Use the assignment routes
app.use("/assignments", assignmentRoutes);

// Start the server
app.listen(PORT, (error) => {
  // Express 5 passes an error here if the server cannot start
  if (error) {
    console.log("Server failed to start:", error.message);
    return;
  }
  console.log(`Server is running at http://localhost:${PORT}`);
});
