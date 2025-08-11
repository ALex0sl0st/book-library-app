import styles from "./BookForm.module.css";
import "../../App.css";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBook, fetchBook } from "../../redux/slices/booksSlice";
import { createBook } from "../../utils/createBook";
import booksData from "..//..//data/books.json";
import { getRandomIndex } from "../../utils/mathFunctions";

import BookActionButton from "./BookActionButton";

function BookForm() {
  const initialFormState = { title: "", author: "" };
  const [form, setForm] = useState({ ...initialFormState });
  const dispatch = useDispatch();

  const handleAddRandomBook = () => {
    const randomBookData = booksData[getRandomIndex(booksData.length)];
    const randomBook = createBook(
      randomBookData.title,
      randomBookData.author,
      false,
      "random"
    );

    dispatch(addBook(randomBook));
  };

  // const thunkFunction = async (dispatch, getState) => {
  //   const url = "http://localhost:4000/random-book";

  //   try {
  //     const { data } = await axios.get(url);

  //     if (data && data.title && data.author) {
  //       dispatch(addBook(createBook(data.title, data.author, false, "API")));
  //     }
  //   } catch (err) {
  //     console.log("Error get book via api", err);
  //   }
  // };

  const handleAddRandomBookViaAPI = () => {
    dispatch(fetchBook());
  };

  function handleChange(e, name) {
    const value = e.target.value;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { title, author } = form;

    if (title && author) {
      const book = createBook(title, author);

      dispatch(addBook(book));
      setForm({ ...initialFormState });
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`left-app-panel appBlock ${styles.bookForm}`}
    >
      <h2 className="big-h2">Add a New Book</h2>

      <div className={styles.bookFormGroup}>
        <label htmlFor="bookFormTitle">Title:</label>
        <input
          type="text"
          id="bookFormTitle"
          placeholder="Enter book title"
          value={form.title}
          onChange={(e) => handleChange(e, "title")}
          className="baseInputStyles"
        />
      </div>

      <div className={styles.bookFormGroup}>
        <label htmlFor="bookFormAuthor">Author:</label>
        <input
          type="text"
          id="bookFormAuthor"
          placeholder="Enter book author"
          name="author"
          value={form.author}
          onChange={(e) => handleChange(e, "author")}
          className="baseInputStyles"
        />
      </div>

      <div className={styles.bookActions}>
        <BookActionButton>Add Book</BookActionButton>
        <BookActionButton buttonType="button" onClick={handleAddRandomBook}>
          Add Random
        </BookActionButton>
        <BookActionButton
          buttonType="button"
          onClick={handleAddRandomBookViaAPI}
        >
          Add Random Book via API
        </BookActionButton>
      </div>
    </form>
  );
}

export default BookForm;
