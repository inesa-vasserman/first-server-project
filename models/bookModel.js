import { readDatabase, writeDatabase } from "../utils/fileUtils.js";

const bookModel = {
  async getAllBooks() {
    const db = await readDatabase();
    return db.books;
  },

  async getBookById(id) {
    const db = await readDatabase();
    return db.books.find(book => book.id === id);
  },

  async updateBook(id, updatedFields) {
    const db = await readDatabase();
    const index = db.books.findIndex(book => book.id === id);

    if (index === -1) return null;

    db.books[index] = {
      ...db.books[index],
      ...updatedFields
    };

    await writeDatabase(db);
    return db.books[index];
  },

  async deleteBook(id) {
    const db = await readDatabase();
    const index = db.books.findIndex(book => book.id === id);

    if (index === -1) return null;

    db.books.splice(index, 1);

    await writeDatabase(db);
    return true;
  },

  async putBook(book) {
    const db = await readDatabase();
    db.books.push(book);
    await writeDatabase(db);
    return book;
  }
};

export default bookModel;
