1. server.js: it open the localhost and give you the route.
2. config/db.js: It connect to the mongodb connection.
3. models/User.js: it is the user schema.
4. middleware/auth.js: verify the token and find the user.
5. utils/generateToken.js: generate the token for users.
6. controllers/internController.js: Don't understand.
7. controllers/taskController.js:Don't understand.
8. controllers/submissionController.js:Don't understand.
9. controllers/dashboardController.js:Don't understand.

### getIntern

- Read: Read the data from the query of present. Then set a variable filter and store the first value {role: 'intern'}
- check: check for the value like department, isActive and search if they are present then add them to the filter object. But I don't understand '.$or' in the search section.
- Database: And it take the object filter and give it to the find method to find the interns and sort them to new to old ones.
- Replay: Return the interns json.

### createIntern

- Read: Read the req.body data and make a object by sending those data through pickFields.
- check: check for if name , email and password present if not give a 400 error bad input.
- Database: Using the create method it send those spread data with a role of intern and it return the newly create object. and you have to separate the password from it store the rest in the object.
- Replay: Return the interns object.

### getIntern GET /api/interns/:id

- Read: it will read the id from the params.
- Database: then try to find the one data with passing to the findOne method and store the value.
- check: if there is not a value store then then return 404 not found error.
- Replay: Return the interns json.

### updateIntern

- Read: it will read the id from the params.
- check: after that it fetch the data from data base if it not present then return 404 not found.
- Database: then it create an object from the req.body by going through PickFields then reassign the value in the intern object with the help of object.assign. and then save not findAndUpdate because findAndUpdate change the password also so we just save the other value not password. then remove the password form the return object.
- Replay: Return the interns json.

### deleteIntern

- Read: it will read the id from the params
- check: if the intern not present return 404 not found.
- Database: if he intern id present it delete that intern and there task and the submission.
- Replay: then return the message intern deleted

## taskController table

### updateTask

- Read: it will read the id from the params. and all the req.body data go through pick fields then store in data.
- check: and find the all the task of that particular intern id has. if there is non then it will give 404 task not found.
  Then check this user is a intern and if the task assign to the intern not equal to the login intern then give a 403 You can only update your own task. Then check the data key field most be status other than that it give 403Interns can only update the status. then check the status most be either completed and in progress other than that give 403.
- Database: Then update the task with the data that provided then save. I don't get this part task.populate(...INTERN_POPULATE);
- Replay: then return the json.

### getTasks

- Read and check: Read the data from the query that presented. Then set a variable filter and store the keys like status, priority, assignedTo if they are present.

- Database: And it take the object filter and give it to the find method to find the tasks and sort them to new to old ones.I don't get this part task.populate(...INTERN_POPULATE);
- Replay: Return the tasks json.

### createTask

- Read: Read the req.body data and make a object by sending those data through pickFields.
- check: check for if title , assignedTo and deadline present if not give a 400 error bad input. and also check the assignedTo intern still active or not.
- Database: Then create that task and populate the task with the assignedTo intern name email then return the task in json format.
- Replay: Return the task json.

### getMyTasks GET /api/tasks/my?status=

- Read: it will read the id from req.user.id then assign that value to filter.
- check: Then check if there is a req.query.status if present assign that value to the filter.status.
- Database: then try to find the all tasks with passing to the find method and store the variable with sorted.
- Replay: Return the variable with json format.

### deleteTask

- Read: it will read the task id from the params
- check: if the task not present return 404 not found.
- Database: if he task id present it delete many task with that id from Submission table.
- Replay: then return the message task deleted
