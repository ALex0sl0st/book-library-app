import styles from "./BookList.module.css";
import "../../App.css";
import { useSelector } from "react-redux";

function BookList() {
  const books = useSelector((state) => state.books);

  return (
    <div className={`appBlock ${styles.bookList}`}>
      <h2 className="big-h2">BookList</h2>
      {books.length === 0 ? (
        <p>No books available</p>
      ) : (
        books.map((book, index) => (
          <h3>
            {index + 1}. {book.author}-{book.title}
          </h3>
        ))
      )}
    </div>
  );
}

export default BookList;
