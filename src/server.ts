import express, { type Request, type Response } from "express";
import { v4 as uuidv4, validate as uuidValidate } from "uuid";

const app = express();
app.use(express.json());

const books = [
  {
    id: uuidv4(),
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    published: true,
  },
  {
    id: uuidv4(),
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    published: true,
  },
  {
    id: uuidv4(),
    title: "1984",
    author: "George Orwell",
    published: false,
  },
];

app.get("/", (req, res) => {
  res.status(200).json({ message: "Welcome to the Bookshelf API!" });
});

app.get("/api/books", (req: Request, res: Response) => {
  res.status(200).json(books);
});

app.get("/api/books/:id", (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "Book ID parameter is required" });
  }
  if (!uuidValidate(id)) {
    return res.status(400).json({ message: "Invalid book ID parameter" });
  }
  const book = books.find((b) => b.id === id);
  if (book) {
    res.status(200).json(book);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

app.post("/api/books", (req: Request, res: Response) => {
  console.log("request body:", req.body);
  res.status(201).json({ message: "Book created successfully" });
  const { title, author, published } = req.body;
  if (!title || !author) {
    return res.status(400).json({ message: "Title and author are required" });
  }
  if (typeof published !== "boolean") {
    return res.status(400).json({ message: "Published must be a boolean" });
  }
  const newBook = {
    id: uuidv4(),
    title,
    author,
    published: published ?? false,
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put("/api/books/:id", (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "Book ID parameter is required" });
  }
  if (!uuidValidate(id)) {
    return res.status(400).json({ message: "Invalid book ID parameter" });
  }
  const bookIndex = books.findIndex((b) => b.id === id);
  const book = books[bookIndex];
  if (book) {
    const { title, author, published } = req.body;
    if (title) {
      book.title = title;
    }
    if (author) {
      book.author = author;
    }
    if (typeof published === "boolean") {
      book.published = published;
    }
    res.status(200).json(book);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

app.delete("/api/books/:id", (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: "Book ID parameter is required" });
  }
  if (!uuidValidate(id)) {
    return res.status(400).json({ message: "Invalid book ID parameter" });
  }
  const bookIndex = books.findIndex((b) => b.id === id);
  if (bookIndex !== -1) {
    const deletedBook = books.splice(bookIndex, 1);
    res.status(200).json(deletedBook[0]);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
