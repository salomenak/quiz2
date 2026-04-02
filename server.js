const express = require('express');
const app = express();
const PORT = 3000;

let books = [
    { id: 1, title: "1984", author: "George Orwell" },
    { id: 2, title: "The Great Gatsby", author: "F. Scott Fitzgerald" }
];

app.use(express.json());

// GET /books - აბრუნებს ყველა წიგნს
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

// GET /books/:id - აბრუნებს კონკრეტულ წიგნს (შეცდომაა!)
app.get('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);

    if (!book) {
        return res.status(404).json({ message: "წიგნი ვერ მოიძებნა" });
    }
    res.status(200).json(book);
});

// POST /books - ამატებს ახალ წიგნს (დაუსრულებელია და შეცდომაა!)
app.post('/books', (req, res) => {
    const { title, author } = req.body;

    const newBook = {
        id: books.length + 1,
        title,
        author
    };

    books.push(newBook);
    res.status(201).json(newBook);

});

app.delete('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const bookIndex = books.findIndex(book => book.id === bookId);

    if (bookIndex === -1) {
        return res.status(404).send('not found');
    }

    books.splice(bookIndex, 1);
    res.status(200).send('success');
})

app.listen(PORT, () => {
    console.log(`Books API უსმენს პორტს: ${PORT}`);
});