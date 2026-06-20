const express = require('express');

const app = express();

const booksRouter = require('./routes/books');
const userRouter = require('./routes/user');
const renderRouter = require('./routes/render');

app.use(renderRouter);

app.use(express.json());

app.use('/api/books', booksRouter);
app.use('/api/user', userRouter);
app.use('/uploads', express.static('uploads'));
app.use(express.urlencoded());
app.set("view engine", "ejs");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});