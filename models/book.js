class Book {
    constructor(id = "string", title = "string", description = "string",
    authors = "string", favorite = "string", fileCover = "string", fileName = "string", fileBook = "string") {
        this.id = id;
        this.title = title;
        this.description = description;
        this.authors = authors;
        this.favorite = favorite;
        this.fileCover = fileCover;
        this.fileName = fileName;
        this.fileBook = fileBook;
  }
}

module.exports = Book;