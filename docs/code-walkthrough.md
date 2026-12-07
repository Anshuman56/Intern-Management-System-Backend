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
