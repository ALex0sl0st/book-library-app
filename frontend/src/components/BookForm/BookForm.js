import styles from "./BookForm.module.css";
import "../../App.css";
import { ImSpinner9 } from "react-icons/im";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addBook,
  fetchBook,
  selectIsLoadingViaAPI,
} from "../../redux/slices/booksSlice";
import { createBook } from "../../utils/createBook";
import booksData from "..//..//data/books.json";
import { getRandomIndex } from "../../utils/mathFunctions";
import { setError } from "../../redux/slices/errorSlice";
import BookActionButton from "./BookActionButton";

function BookForm() {
  const initialFormState = { title: "", author: "" };
  const [form, setForm] = useState({ ...initialFormState });
  const dispatch = useDispatch();

  const isLoadingViaAPI = useSelector(selectIsLoadingViaAPI);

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

  const handleAddRandomBookViaAPI = () => {
    if (!isLoadingViaAPI) {
      dispatch(fetchBook("http://localhost:4000/random-book"));
    }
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
    } else {
      dispatch(
        setError(
          `Missed ${title ? "author" : author ? "title" : "title and author"}`
        )
      );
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
          disabled={isLoadingViaAPI}
        >
          {isLoadingViaAPI ? (
            <>
              Loading Book... <ImSpinner9 className={styles.spinner} />
            </>
          ) : (
            "Add Random Book via API"
          )}
        </BookActionButton>
      </div>
    </form>
  );
}

export default BookForm;
