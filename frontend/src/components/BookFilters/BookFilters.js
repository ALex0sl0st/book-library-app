import styles from "./BookFilters.module.css";
import "../../App.css";
import BookActionButton from "../BookForm/BookActionButton";
import { useState } from "react";

function BookFilters() {
  const initialFormState = {
    authorFilter: "",
    titleFilter: "",
    onlyFavorite: false,
  };
  const [form, setForm] = useState({ ...initialFormState });

  function handleChange(e, name) {
    const { type, value, checked } = e.target;

    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setForm({ ...initialFormState });
  }

  return (
    <form onSubmit={handleSubmit} className={`appBlock ${styles.bookFilters}`}>
      {/* <h2 className="big-h2">BookFilters</h2> */}

      <div className={styles.formInputs}>
        <input
          className="baseInputStyles"
          placeholder="Filter by author..."
          type="text"
          onChange={(e) => handleChange(e, "authorFilter")}
          value={form.authorFilter}
        />
        <input
          className="baseInputStyles"
          placeholder="Filter by title..."
          type="text"
          onChange={(e) => handleChange(e, "titleFilter")}
          value={form.titleFilter}
        />
      </div>

      <div className={styles.filterActionsBlock}>
        <label className={styles.favoriteCheckBox}>
          <input
            type="checkbox"
            checked={form.onlyFavorite}
            onChange={(e) => handleChange(e, "onlyFavorite")}
          />
          Only Favorite
        </label>
        <BookActionButton className={styles.resetButton}>
          Reset Filters
        </BookActionButton>
      </div>
    </form>
  );
}

export default BookFilters;
