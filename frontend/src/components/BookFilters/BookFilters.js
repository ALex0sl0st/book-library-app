import styles from "./BookFilters.module.css";
import "../../App.css";
import BookActionButton from "../BookForm/BookActionButton";
import { useDispatch, useSelector } from "react-redux";
import {
  setFilterData,
  resetFilter,
  selectFilters,
} from "../../redux/slices/filterSlice";

function BookFilters() {
  const dispatch = useDispatch();
  const filterData = useSelector(selectFilters);

  function handleChange(e, name) {
    const { type, value, checked } = e.target;
    const normalized = type === "checkbox" ? checked : value;
    dispatch(setFilterData({ name, value: normalized }));
  }

  return (
    <form className={`appBlock ${styles.bookFilters}`}>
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
        <BookActionButton
          buttonType="button"
          className={styles.resetButton}
          onClick={() => dispatch(resetFilter())}
        >
          Reset Filters
        </BookActionButton>
      </div>
    </form>
  );
}

export default BookFilters;
