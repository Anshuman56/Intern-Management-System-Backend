1. Why user this lines in server.js?
   app.use("/api/auth", authRoutes);
   app.use("/api/interns", internRoutes);
   app.use("/api/tasks", taskRoutes);
   app.use("/api/submissions", submissionRoutes);
   app.use("/api/dashboard", dashboardRoutes);
2. what ${conn.connection.host} things mean in config/db.js?
3. why need { isActive: { type: Boolean, default: true },
   },
   { timestamps: true } schema element?
4. what is pre() in models/User.js;
5. what does Object.fromEntries mean in controller/internController.js
6. I don't understand the controller/internController.js.
7. I don't understand the controller/taskController.js
8. I don't understand the controller/submissionController.js
9. I don't understand the controllers/dashboardController.js

Walk through an admin login, step by step, from the form to the token.
What does protect do, and where does req.user come from? Why must adminOnly run after it?
Why is the password select: false, and why does login use .select("+password")?
What does the pre-save hook do, and why check isModified("password")? Why does updateIntern use save()?
What attack does pickFields stop?
Why is the search text escaped before new RegExp?
Why are there no try/catch blocks, and where do errors go? What does error code 11000 mean?
Why is a deactivated intern blocked even with a valid token?
Why must /my come before /:id in taskRoutes.js?
How does updateTask stop an intern from editing someone else's task, or from marking it Completed?
What does populate do? Point to one place it's used.
In the dashboard, what do Promise.all and $group do?

I don't know to many of the question.
