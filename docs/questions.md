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

10. Walk through an admin login, step by step, from the form to the token.

- admin will enter there password and email then enter login. if it match it will let you in and give you a token. and when you add or delete any thing that token will pass and prof you are admin.

11. What does protect do, and where does req.user come from? Why must adminOnly run after it?

- it come from the auth where it check the user is has a token or not and if there is token then it verify if it is valid and return the user and then check the user is active or not if it is active return the next. if not give 401 error not logged in.

12. Why is the password select: false, and why does login use .select("+password")?

- I don't know.

13. What does the pre-save hook do, and why check isModified("password")? Why does updateIntern use save()?
14. What attack does pickFields stop?
15. Why is the search text escaped before new RegExp?

- I don't know.

16. Why are there no try/catch blocks, and where do errors go? What does error code 11000 mean?
17. Why is a deactivated intern blocked even with a valid token?

- if there the deactivated intern and there isActive is false then they can log in but it show them 403 you are logged in but access any thing any longer. There user information and submission and task present but they are removed form the list.

18. Why must /my come before /:id in taskRoutes.js?

- It will check the with the intern assigned or is this the admin login or intern.

19. How does updateTask stop an intern from editing someone else's task, or from marking it Completed?

- it will take the user.role then check the role is intern or not if it is intern then it can only update the status and any other key values filtered our from the data.it can only update the task who assign to that intern.

20. What does populate do? Point to one place it's used.

- Populate the task with adding extra value like the intern name and there email with the task.

21. In the dashboard, what do Promise.all and $group do?

- I really don't understand the dashboardController.js
