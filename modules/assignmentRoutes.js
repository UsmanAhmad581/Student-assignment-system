const express = require("express");
const Assignment = require("./Assignment");

// A router is a small group of related routes
const router = express.Router();

// ---------- Helper functions ----------

// Show a simple error page with a message and a status code
function showError(res, statusCode, message) {
  res.status(statusCode).render("error", { message: message });
}

// Called inside a catch block. A bad ID (CastError) is the student's mistake (400),
// anything else is a server problem (500).
function handleCatch(res, error) {
  if (error.name === "CastError") {
    showError(res, 400, "Invalid assignment ID.");
  } else {
    showError(res, 500, "Something went wrong: " + error.message);
  }
}

// Today's date as text like "2026-12-05", so it can be compared with deadlines
function getTodayText() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

// Check the form data and return a list of error messages (empty list = valid)
function validateAssignment(body) {
  const errors = [];

  if (!body.title || body.title.trim() === "") {
    errors.push("Title cannot be empty.");
  }
  if (!body.subject || body.subject.trim() === "") {
    errors.push("Subject cannot be empty.");
  }
  if (!body.deadline || body.deadline.trim() === "") {
    errors.push("Deadline must be provided.");
  } else if (isNaN(new Date(body.deadline))) {
    errors.push("Deadline is not a valid date.");
  }

  return errors;
}

// ---------- Routes ----------
// Remember: app.js mounts this router at /assignments,
// so "/" below means /assignments and "/add" means /assignments/add.

// 1. GET / : dashboard, show all assignments and the statistics
// Optional ?filter=all|pending|completed|overdue — stats are always
// counted over ALL assignments, only the list shown is filtered.
router.get("/", async (req, res) => {
  try {
    const assignments = await Assignment.find();
    const today = getTodayText();

    // Count the statistics with a simple loop
    let total = assignments.length;
    let completed = 0;
    let pending = 0;
    let overdue = 0;

    for (let i = 0; i < assignments.length; i++) {
      const deadlineText = assignments[i].deadline.toISOString().slice(0, 10);

      if (assignments[i].completed) {
        completed++;
      } else {
        pending++;
        // A pending assignment is overdue when its deadline is before today
        if (deadlineText < today) {
          overdue++;
        }
      }
    }

    // Filter the list shown, if the dashboard asked for one view
    const filter = ["pending", "completed", "overdue"].includes(req.query.filter)
      ? req.query.filter
      : "all";
    const shown = assignments.filter((a) => {
      const deadlineText = a.deadline.toISOString().slice(0, 10);
      if (filter === "completed") return a.completed;
      if (filter === "pending") return !a.completed && deadlineText >= today;
      if (filter === "overdue") return !a.completed && deadlineText < today;
      return true;
    });

    res.render("index", {
      pageTitle: "Student Assignment Management System",
      assignments: shown,
      today: today,
      stats: { total, completed, pending, overdue },
      filter: filter,
    });
  } catch (error) {
    handleCatch(res, error);
  }
});

// 2. GET /add : show the empty add form
router.get("/add", (req, res) => {
  res.render("add", {
    errors: [],
    formData: { title: "", subject: "", description: "", deadline: "" },
  });
});

// 3. POST /add : save a new assignment
router.post("/add", async (req, res) => {
  try {
    const errors = validateAssignment(req.body);

    // If something is wrong, show the form again with the messages and the old values
    if (errors.length > 0) {
      return res.status(400).render("add", { errors: errors, formData: req.body });
    }

    await Assignment.create({
      title: req.body.title.trim(),
      subject: req.body.subject.trim(),
      description: req.body.description ? req.body.description.trim() : "",
      deadline: req.body.deadline,
    });

    res.redirect("/assignments");
  } catch (error) {
    handleCatch(res, error);
  }
});

// 4. GET /edit/:id : show the edit form filled with the saved data
router.get("/edit/:id", async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);

    // findById gives null when the ID is valid but nothing was found
    if (!assignment) {
      return showError(res, 404, "Assignment not found.");
    }

    res.render("edit", {
      id: assignment._id,
      errors: [],
      formData: {
        title: assignment.title,
        subject: assignment.subject,
        description: assignment.description,
        // A date input needs the text format YYYY-MM-DD
        deadline: assignment.deadline.toISOString().slice(0, 10),
      },
    });
  } catch (error) {
    handleCatch(res, error);
  }
});

// 5. POST /edit/:id : update an assignment
router.post("/edit/:id", async (req, res) => {
  try {
    const errors = validateAssignment(req.body);

    if (errors.length > 0) {
      return res.status(400).render("edit", {
        id: req.params.id,
        errors: errors,
        formData: req.body,
      });
    }

    const updated = await Assignment.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body.title.trim(),
        subject: req.body.subject.trim(),
        description: req.body.description ? req.body.description.trim() : "",
        deadline: req.body.deadline,
      },
      { returnDocument: "after", runValidators: true }
    );

    if (!updated) {
      return showError(res, 404, "Assignment not found.");
    }

    res.redirect("/assignments");
  } catch (error) {
    handleCatch(res, error);
  }
});

// 6. POST /delete/:id : delete an assignment
router.post("/delete/:id", async (req, res) => {
  try {
    const deleted = await Assignment.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return showError(res, 404, "Assignment not found.");
    }

    res.redirect("/assignments");
  } catch (error) {
    handleCatch(res, error);
  }
});

// 7. POST /complete/:id : mark an assignment as completed
router.post("/complete/:id", async (req, res) => {
  try {
    const updated = await Assignment.findByIdAndUpdate(
      req.params.id,
      { completed: true },
      { returnDocument: "after", runValidators: true }
    );

    if (!updated) {
      return showError(res, 404, "Assignment not found.");
    }

    res.redirect("/assignments");
  } catch (error) {
    handleCatch(res, error);
  }
});

// Export the router so app.js can use it
module.exports = router;
