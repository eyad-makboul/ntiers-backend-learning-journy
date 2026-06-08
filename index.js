const express = require('express');
const mongoose=require('mongoose');
const morgan=require('morgan');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
dotenv.config({ path: './config.env' });
const app = express();
const userRoute = require('./routes/user.route');
const postRoute = require('./routes/post.route');
const authRoute = require('./routes/auth.route');
const handelError = require('./middlewares/handelError');

const logFilePath = path.join(__dirname, 'logs', 'access.log');
fs.mkdirSync(path.dirname(logFilePath), { recursive: true });
const logStream = fs.createWriteStream(logFilePath, { flags: 'a' });
app.use(morgan('combined', { stream: logStream }));

app.use(express.json());
app.use(morgan('dev'));
app.use('/users', userRoute);
app.use('/posts', postRoute);
app.use('/auth', authRoute);    
app.use(handelError);



const mongoUri = process.env.ATLAS_DB;
if (!mongoUri) {
    console.error('Missing MongoDB connection string: ATLAS_DB is not defined in config.env');
    process.exit(1);
}

mongoose.connect(mongoUri).then(() => {
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Failed to connect to MongoDB', err);
});

app.listen(3000, '127.0.0.1', () => {
    console.log('Server is running on port 3000');
});
module.exports = app;