console.log('INDEX FILE LOADED');

const express = require('express')

const app = express();

class Books {
    constructor(id = "string", title = "string", description = "string",
    authors = "string", favorite = "string", fileCover = "string", fileName = "string") {
        this.id = id;
        this.title = title;
        this.description = description;
        this.authors = authors;
        this.favorite = favorite;
        this.fileCover = fileCover;
        this.fileName = fileName;
  }
}

const stor = {
books: [
    new Books('1', 'Book 1', 'Description 1'),
    new Books('2', 'Book 2', 'Description 2'),
]
}; 

app.use(express.json())

app.get('/api/books', (req, res) => {
    const {books} = stor;
    res.json(books); 
});

app.get('/api/books/:id', (req, res) => {
    const {books} = stor;
    const {id} = req.params;
    const idx = books.findIndex(el => el.id === id); 

    if (idx !== -1) {
        res.json(books[idx])
    } else {
        res.status(404)
        res.json('404 || страница не найдена')
    }

})

app.post('/api/user/login', (req, res) => {

    res.status(201)
    res.json({
        id:1,
        mail: "test@mail.ru"
    })
})


app.post('/api/books', (req, res) => {
    const{books} = stor
    const {title, description} = req.body

    const newBook = new Books(Date.now().toString(), title, description)
    books.push(newBook)
    res.status(201)
    res.json(newBook)
})

app.put('/api/books/:id', (req, res) => {
    const{books} = stor
    const {title, description} = req.body 
    const {id} = req.params
    const idx = books.findIndex(el => el.id === id) 

    if (idx !== -1) {
        books[idx] = {
            ...books[idx],
            title,
            description
        }

        res.json(books[idx])

    } else {
        res.status(404)
        res.json('404 || страница не найдена')        
    }
    
})

app.delete('/api/books/:id', (req, res) => {
    const{books} = stor
    const {id} = req.params
    const idx = books.findIndex(el => el.id === id) 

    if (idx !== -1) {
        books.splice(idx, 1)
        res.send("ok")

    } else {
        res.status(404)
        res.json('404 || страница не найдена') 
    }

})

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('Hello Express');
});

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});