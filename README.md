# Student Assignment Management System

A simple web application where a student can add, edit, delete and complete assignments, and see how many are completed, pending and overdue.
It was built as a Web Engineering course project.Might have some erros

## Features
- Dashboard with 4 statistic cards: total, completed, pending and overdue assignments
- Table of all assignments with title, subject, description, deadline and status
- Status labels: Completed, Pending, Overdue
- Add a new assignment
- Edit an assignment
- Delete an assignment
- Mark an assignment as completed (the button is only shown while it is pending)
- Validation: title and subject cannot be empty, the deadline is required, and simple error messages are shown
- Invalid or unknown assignment IDs show an error page instead of crashing the app hee
- Data is saved in MongoDB, so it is still there after a page refresh or a server restart
- Responsive design: sidebar layout on large screens, top menu and stacked cards on tablets and phones

## Technologies
Node.js, Express.js, JavaScript, EJS, HTML, CSS, MongoDB, Mongoose (nothing else).

## Requirements
- Node.js (version 18 or newer)
- MongoDB installed and running on your computer (default address `127.0.0.1:27017`)....

## Installation and running
1. Open a terminal in the project folder:

        cd student-assignment-management

2. Install the packages:

        npm install

3. Check the `.env` file. It should contain:

        MONGO_URI=mongodb://127.0.0.1:27017/student_assignments

4. Make sure MongoDB is running (on Windows it normally runs as a service; otherwise start it with `mongod`).

5. Start the server:

        npm start

   or, to restart automatically when you edit a file (uses nodemon):

        npm run dev

6. Open http://localhost:3000 in your browser. You should see the dashboard.

The database `student_assignments` is created automatically the first time you add an assignment.

## Pages and routes
The assignment routes are mounted at `/assignments` in `app.js`.

| Method | URL                         | What it does                              |
|--------|-----------------------------|-------------------------------------------|
| GET    | `/`                         | Redirects to the dashboard                |
| GET    | `/assignments`              | Dashboard: statistics and all assignments |
| GET    | `/assignments/add`          | Shows the add form                        |
| POST   | `/assignments/add`          | Saves a new assignment                    |
| GET    | `/assignments/edit/:id`     | Shows the edit form                       |
| POST   | `/assignments/edit/:id`     | Updates an assignment                     |
| POST   | `/assignments/delete/:id`   | Deletes an assignment                     |
| POST   | `/assignments/complete/:id` | Marks an assignment as completed          |

HTML forms can only send GET and POST, so edit, delete and complete all use POST routes.

## Project structure
    student-assignment-management/
    |-- modules/
    |   |-- db.js                  connects to MongoDB
    |   |-- Assignment.js          the Assignment model (schema)
    |   |-- assignmentRoutes.js    all assignment routes and validation
    |-- public/
    |   |-- css/style.css          all styling and responsive rules
    |-- views/
    |   |-- index.ejs              dashboard (statistics + table)
    |   |-- add.ejs                add assignment form
    |   |-- edit.ejs               edit assignment form
    |   |-- error.ejs              error page
    |-- app.js                     starts the Express server
    |-- package.json               project info, packages and npm scripts
    |-- package-lock.json          exact package versions (created by npm)
    |-- .env                       database connection string
    |-- HANDOFF.md                 daily progress notes
    |-- README.md                  this file

## How it works
1. The student opens a page in the browser. Express finds the matching route in `assignmentRoutes.js`.
2. The route asks MongoDB for data through the Mongoose `Assignment` model (for example `Assignment.find()`).
3. The route sends the data to an EJS view with `res.render()`. EJS builds the final HTML and the browser shows it.
4. When the student submits a form, the browser sends a POST request. Express reads the form data with `req.body`, the route checks it, and then saves it with Mongoose.
5. After saving, the route calls `res.redirect("/assignments")`, so the dashboard loads again with the new data.

## Assignment data (Mongoose schema)
| Field       | Type    | Notes                         |
|-------------|---------|-------------------------------|
| title       | String  | required                      |
| subject     | String  | required                      |
| description | String  | optional                      |
| deadline    | Date    | required                      |
| completed   | Boolean | default `false` (pending)     |

An assignment is **overdue** when it is still pending and its deadline is before today. An assignment due today is not overdue.

## Important methods
- `Assignment.find()`: get all assignments
- `Assignment.findById(id)`: get one assignment
- `Assignment.create({...})`: save a new assignment
- `Assignment.findByIdAndUpdate(id, {...}, options)`: change an assignment
- `Assignment.findByIdAndDelete(id)`: remove an assignment
- `req.params.id`: the ID from the URL
- `req.body`: the data from the submitted form
- `res.render("view", data)`: show an EJS page
- `res.redirect(url)`: send the browser to another page
- `res.status(code)`: set the HTTP status (400 = bad request, 404 = not found)

## Testing
The following was tested with a real MongoDB database and a browser at desktop, laptop, tablet and phone sizes: adding, editing, deleting, marking completed, the four statistics, overdue detection, validation messages, invalid IDs, refreshing the page, restarting the server, and that no page scrolls sideways on small screens.
