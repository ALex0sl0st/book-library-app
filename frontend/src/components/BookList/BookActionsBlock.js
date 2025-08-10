import styles from "./BookActionsBlock.module.css";
import { BsBookmarkStar } from "react-icons/bs";
import { BsBookmarkStarFill } from "react-icons/bs";
import { useDispatch } from "react-redux";
import { toggleFavorite, deleteBook } from "../../redux/books/actionCreators";

function BookActionsBlock({ isFavorite, id }) {
  const dispatch = useDispatch();

  function toggleFavoriteBook() {
    dispatch(toggleFavorite(id));
  }

  return (
    <div className={`${styles.bookActionsBlock}`}>
      {isFavorite ? (
        <BsBookmarkStarFill
          className={styles.favoriteIcon}
          onClick={toggleFavoriteBook}
        />
      ) : (
        <BsBookmarkStar
          className={styles.favoriteIcon}
          onClick={toggleFavoriteBook}
        />
      )}

      <button
        className={styles.deleteButton}
        onClick={() => dispatch(deleteBook(id))}
      >
        Delete
      </button>
    </div>
  );
}

export default BookActionsBlock;
