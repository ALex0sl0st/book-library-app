import styles from "./BookList.module.css";
import "../../App.css";

function BookList() {
  return (
    <div className={`appBlock ${styles.bookList}`}>
      <h2 className="big-h2">BookList</h2>
      <p>No books available</p>
    </div>
  );
}

export default BookList;
