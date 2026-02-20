import express, { type Request, type Response}  from "express";


const app = express();

const books = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    published: true,
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    published: true,
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    published: false,
  },
];

app.get("/", (req, res) => {
  res.status(200).json({ message: "Welcome to the Bookshelf API!" });
});

app.get("/books", (req: Request, res: Response) => {
  res.status(200).json(books);
});

app.get("/books/:id", (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "Book ID parameter is required" });
  }
  if (isNaN(parseInt(id))) {
    return res.status(400).json({ message: "Invalid book ID parameter" });
  }
  const book = books.find((b) => b.id === parseInt(id));
  if (book) {
    res.status(200).json(book);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
