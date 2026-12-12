# Handoff: Student Assignment Management System

## Status
All three planned days are complete. The project is functional and ready to submit.

## Completed (Day 1)
- npm project with express, ejs, mongoose, dotenv, and nodemon (development only)
- Express set up with EJS, express.urlencoded() and express.static()
- MongoDB connection (modules/db.js), connection string in .env
- Assignment model (title, subject, description, deadline, completed)
- Router mounted at /assignments

## Completed (Day 2)
- 7 assignment routes in modules/assignmentRoutes.js (list, add form, add, edit form, edit, delete, complete)
- Dashboard statistics (total, completed, pending, overdue) counted with a for loop
- Validation (title, subject, deadline) with simple error messages, plus error page for invalid or unknown IDs (400 / 404)

## Completed (Day 3)
- New design in public/css/style.css: sidebar navigation, page header, white cards, blue and purple colors, rounded corners, subtle shadows, hover effects and transitions, CSS variables for all colors
- Every page now uses the same layout: sidebar (nav), header, main (section), footer
- Dashboard: 4 statistic cards and a table with Completed (green), Pending (purple) and Overdue (red) status labels
- Forms: aligned labels and inputs, required marks (*), placeholders, Save / Update and Cancel buttons, "Back to Dashboard" button, error messages in a red box that keep the typed values
- Responsive design with media queries (1200px, 1100px, 900px, 760px, 480px):
  - above 1200px: sidebar on the left and a normal table
  - 1200px and below: each table row becomes a small card with labels (Title, Subject, ...)
  - 900px and below: the sidebar becomes a menu bar at the top
  - 760px and below: forms use one column
  - 480px and below: smaller spacing, buttons use the full width
- README.md added
- Backend was not changed on Day 3 (app.js, modules/ and package.json are the same as Day 2)

## Files changed on Day 3
- public/css/style.css: fully rewritten
- views/index.ejs, views/add.ejs, views/edit.ejs, views/error.ejs: new layout and markup (same form fields, names, routes, ids and logic)
- README.md: NEW
- HANDOFF.md: this file

## File structure
    student-assignment-management/
    |-- modules/
    |   |-- db.js
    |   |-- Assignment.js
    |   |-- assignmentRoutes.js
    |-- public/css/style.css
    |-- views/
    |   |-- index.ejs
    |   |-- add.ejs
    |   |-- edit.ejs
    |   |-- error.ejs
    |-- app.js
    |-- package.json
    |-- package-lock.json   (created by npm)
    |-- .env
    |-- HANDOFF.md
    |-- README.md

## Commands
    npm install     # install packages
    npm start       # run the server
    npm run dev     # run with auto-restart (nodemon)

MongoDB must be running. Open http://localhost:3000

## Tested on Day 3 (Linux, Node 22, MongoDB 8.0, Chromium browser driven by a test script)
- Server starts and connects to MongoDB; "/" redirects to the dashboard; CSS loads (200)
- Full click-through at desktop (1440px) and phone (375px): add, edit, make overdue by editing the deadline, mark completed, refresh, delete. Statistics were correct after every step and returned to the starting values after the delete
- Records checked directly in MongoDB (title, subject, description, deadline, completed all saved correctly)
- Refresh keeps the data, and the data was still there after stopping and restarting the server
- Overdue: a pending assignment with a past deadline counts as overdue; completing it removes it from the overdue count; an assignment due today is not overdue
- Validation message shown on the add form (title of only spaces), typed values kept
- Invalid ID page (/assignments/edit/abc) shows correctly
- No sideways scrolling on any page at 1440, 1280, 1024, 768, 375 and 320 pixel widths. Very long words in the title and description wrap correctly
- Screenshots of the dashboard, add form, form with error and error page were checked at all of those widths
- Bugs found and fixed during testing: words were being cut in the middle in narrow table columns, row lines were misaligned in the Actions column, and the table was too cramped on tablets (fixed by switching to cards below 1200px)
- Not tested: Windows or macOS, Firefox or Safari, real phones (small screens were tested with a browser window set to phone sizes)

## Remaining
- [ ] "View pending assignments only" page (completed: false). It was on the Day 1 list but was never part of the Day 2 or Day 3 tasks, so it is not built. Add it only if the assignment needs it
- [ ] Nothing else is planned

## Notes
- HTML forms send only GET and POST, so edit, delete and complete use POST routes.
- With findByIdAndUpdate(), pass { returnDocument: "after" } to get the updated document, and { runValidators: true } to check required fields.
- Deadlines are saved as dates at midnight UTC and shown as YYYY-MM-DD, so the date the student picks is the date shown.
- The sidebar markup is repeated in each view file (no EJS partials), to keep the same simple one-file-per-page style as the course template.
- npm audit reports 2 moderate warnings from nodemon's minimatch dependency (development only). Do not run "npm audit fix --force"; it downgrades nodemon.
