const Book = require('./models/Book');

module.exports = {
    books: [
        new Book('1', 'Book 1', 'Description 1'),
        new Book('2', 'Book 2', 'Description 2')
    ]
};