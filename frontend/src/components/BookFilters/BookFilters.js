import styles from "./BookFilters.module.css";
import "../../App.css";
import BookActionButton from "../BookForm/BookActionButton";
import { useDispatch, useSelector } from "react-redux";
import { setFilterData, resetFilter } from "../../redux/slices/filterSlice";

function BookFilters() {
  const dispatch = useDispatch();
  const filterData = useSelector((state) => state.filter);

  function handleChange(e, name) {
    const { type, value, checked } = e.target;
    const normalized = type === "checkbox" ? checked : value;
    dispatch(setFilterData({ name, value: normalized }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    dispatch(resetFilter());
  }

  return (
    <form onSubmit={handleSubmit} className={`appBlock ${styles.bookFilters}`}>
      {/* <h2 className="big-h2">BookFilters</h2> */}

      <div className={styles.formInputs}>
        <input
          className="baseInputStyles"
          placeholder="Filter by author..."
          type="text"
          onChange={(e) => handleChange(e, "author")}
          value={filterData.author}
        />
        <input
          className="baseInputStyles"
          placeholder="Filter by title..."
          type="text"
          onChange={(e) => handleChange(e, "title")}
          value={filterData.title}
        />
      </div>

      <div className={styles.filterActionsBlock}>
        <label className={styles.favoriteCheckBox}>
          <input
            type="checkbox"
            checked={filterData.onlyFavorite}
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
