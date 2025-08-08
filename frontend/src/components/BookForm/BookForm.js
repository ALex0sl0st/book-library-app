import styles from "./BookForm.module.css";
import "../../App.css";
import { useState } from "react";

import BookActionButton from "./BookActionButton";

function BookForm() {
  const initialFormState = { title: "", author: "" };

  const [form, setForm] = useState({ ...initialFormState });

  function handleChange(e) {
    const value = e.target.value;
    setForm({ ...form, [e.target.name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(form);
    setForm({ ...initialFormState });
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
          name="title"
          value={form.title}
          onChange={handleChange}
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
          onChange={handleChange}
          className="baseInputStyles"
        />
      </div>

      <div className={styles.bookActions}>
        <BookActionButton>Add Book</BookActionButton>
        <BookActionButton>Add Random</BookActionButton>
        <BookActionButton>Add Random Book via API</BookActionButton>
      </div>
    </form>
  );
}

export default BookForm;
