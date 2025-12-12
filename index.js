const express = require("express")

const app = express();

app.use(express.json());

//All the routes
const usersRouter = require('./routes/users');


app.use('/users', usersRouter);

const PORT = process.env.PORT || 3001;
console.log(`...Server is running on port ${PORT}`);

app.listen(PORT);