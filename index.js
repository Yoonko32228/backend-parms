import express from "express";
import { BOOKS } from "./book.js";

const app = express();

const PORT = 4000;

app.get("/random", (req, res) => {
  const random = Math.floor(Math.random() * BOOKS.length);
  console.log(random);
  res.json(BOOKS[random]);
});
app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id);

  const findBook = BOOKS.find((book) => {
    if (book.id === id) {
      return book;
    }
  });
  if (!findBook) {
    return res.status(404).json({
      message: "nom oldsongui",
    });
  }

  res.json(findBook);
});
app.get("/books", (req, res) => {
  const { genre, maxPrice, minPages } = req.query;

  let findBook = null;

  if (maxPrice && genre) {
    findBook = BOOKS.filter((book) => {
      if (book.price <= Number(maxPrice) && book.genre === genre) {
        return book;
      }
    });
  } else if (maxPrice) {
    findBook = BOOKS.filter((book) => book.price <= Number(maxPrice));
  } else if (genre) {
    findBook = BOOKS.filter((book) => book.genre === genre);
  } else if (minPages) {
    findBook = BOOKS.filter((book) => book.pages >= Number(minPages));
  }
  if (findBook) {
    res.json(findBook);
  } else {
    res.json(BOOKS);
  }
});

app.get("/books/:id/author", (req, res) => {
  const id = Number(req.params.id);

  const findBook = BOOKS.find((book) => book.id === id);
  res.json(findBook.author);
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`http://localhost:${PORT}`);
});
