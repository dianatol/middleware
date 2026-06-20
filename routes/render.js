const express = require('express');

const Book = require('../models/Book');

const upload = require('../middleware/file');

const router = express.Router();

const stor = require('../storage');

router.get('/books', (req, res) => {

    res.render('index', {
        books: stor.books
    });

});

router.get('/books/create', (req, res) => {

    res.render('create');

});

router.post(
    '/books/create',
    upload.single('fileBook'),
    (req, res) => {

        const {
            title,
            description,
            authors,
            fileCover,
            fileName
        } = req.body;

        const favorite = req.body.favorite === 'on';

        const newBook = new Book(
            Date.now().toString(),
            title,
            description,
            authors,
            favorite,
            fileCover,
            fileName,
            req.file ? req.file.filename : ''
        );

        stor.books.push(newBook);

        res.redirect('/books');
    }
);

router.get('/books/update/:id', (req, res) => {

    const book = stor.books.find(
        book => book.id === req.params.id
    );

    res.render('update', {
        book
    });

});

router.post('/books/update/:id', (req, res) => {

    const book = stor.books.find(
        book => book.id === req.params.id
    );

    book.title = req.body.title;
    book.description = req.body.description;
    book.authors = req.body.authors;

    res.redirect('/books');

});

router.get('/books/:id', (req, res) => {

    const book = stor.books.find(book => book.id === req.params.id);

    if (!book) {
        return res.status(404).send('Книга не найдена');
    }

    res.render('view', { book });

});








module.exports = router;