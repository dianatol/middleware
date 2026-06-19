const express = require('express');
const router = express.Router();
const path = require('path');

const Book = require('../models/Book');
const stor = require('../storage');
const upload = require('../middleware/file');


router.get('/', (req, res) => {
    res.json(stor.books);
});

router.get('/:id', (req, res) => {
    const idx = stor.books.findIndex(book => book.id === req.params.id);

    if (idx === -1) {
        return res.status(404).json({
            error: 'Книга не найдена'
        });
    }

    res.json(stor.books[idx]);
});


router.get('/:id/download', (req, res) => {
    const { id } = req.params;

    const book = stor.books.find(book => book.id === id);

    if (!book) {
        return res.status(404).json({
            error: 'Книга не найдена'
        });
    }

    if (!book.fileBook) {
        return res.status(404).json({
            error: 'Файл книги отсутствует'
        });
    }

    const filePath = path.join(__dirname, '..', 'uploads', book.fileBook);

    res.download(filePath, book.fileName);
});

router.post('/', upload.single('fileBook'), (req, res) => {

    const {
        title,
        description,
        authors,
        favorite,
        fileCover,
        fileName
    } = req.body;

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

    res.status(201).json(newBook);
});

router.put('/:id', (req, res) => {
    const idx = stor.books.findIndex(book => book.id === req.params.id);

    if (idx === -1) {
        return res.status(404).json({
            error: 'Книга не найдена'
        });
    }

    stor.books[idx] = {
        ...stor.books[idx],
        ...req.body
    };

    res.json(stor.books[idx]);
});

router.delete('/:id', (req, res) => {
    const idx = stor.books.findIndex(book => book.id === req.params.id);

    if (idx === -1) {
        return res.status(404).json({
            error: 'Книга не найдена'
        });
    }

    stor.books.splice(idx, 1);

    res.json({
        message: 'Книга удалена'
    });
});

module.exports = router;