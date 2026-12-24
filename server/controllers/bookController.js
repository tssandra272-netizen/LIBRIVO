const Book = require("../models/bookModel");

// Add Book
exports.addBook = async (req, res) => {
  try {
    const {
      bookName,
      author,
      category,
      description,
      price,
      image,
    } = req.body;

    const newBook = new Book({
      bookName,
      author,
      category,
      description,
      price,
      image,
    });

    await newBook.save();

    res.status(201).json({
      message: "Book Added Successfully",
      book: newBook,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Adding Book",
      error: error.message,
    });
  }
};

// Get All Books
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json({
      message: "Books Fetched Successfully",
      books,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Fetching Books",
      error: error.message,
    });
  }
};

// Get Single Book
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book Not Found",
      });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({
      message: "Error Fetching Book",
      error: error.message,
    });
  }
};

// Update Book
exports.updateBook = async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({
        message: "Book Not Found",
      });
    }

    res.status(200).json({
      message: "Book Updated Successfully",
      book: updatedBook,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Updating Book",
      error: error.message,
    });
  }
};

// Delete Book
exports.deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({
        message: "Book Not Found",
      });
    }

    res.status(200).json({
      message: "Book Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error Deleting Book",
      error: error.message,
    });
  }
};