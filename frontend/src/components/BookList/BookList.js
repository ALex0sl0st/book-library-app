import "../../App.css";
import styles from "./BookList.module.css";
import { useSelector } from "react-redux";
import Book from "./Book";
import { reverseCopy } from "../../utils/helpers";

function BookList() {
  const books = useSelector((state) => state.books);

  return (
    <div className={`${styles.bookListBlock} appBlock`}>
      <h2 className="big-h2">BookList</h2>
      {books.length === 0 ? (
        <p>No books available</p>
      ) : (
        <ul className={`${styles.bookList}`}>
          {reverseCopy(books).map((book, index) => (
            <Book book={book} index={index} key={book.id} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default BookList;
