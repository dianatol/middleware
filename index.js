const express = require('express');

const app = express();

const booksRouter = require('./routes/books');
const userRouter = require('./routes/user');

app.use(express.json());

app.use('/api/books', booksRouter);
app.use('/api/user', userRouter);
app.use('/uploads', express.static('uploads'));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});