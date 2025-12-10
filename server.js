const express = require('express');
const connectDB = require('./db/connection');
const session = require('express-session');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(session({
  secret: 'mysupersecretkey',
  resave: false,
  saveUninitialized: true
}));



app.set('view engine', 'ejs');

connectDB();


const userRoutes = require('./routes/userRoutes');
app.use('/users', userRoutes);

app.listen(3000, () => {
  console.log("http://localhost:3000");
});