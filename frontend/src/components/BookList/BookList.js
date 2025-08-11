import "../../App.css";
import styles from "./BookList.module.css";
import { useSelector } from "react-redux";
import Book from "./Book";
import { reverseCopy } from "../../utils/helpers";

function BookList() {
  const books = useSelector((state) => state.books);
  const filters = useSelector((state) => state.filter);

  const filteredBooks = books.filter((book) => {
    const matchesTitle = book.title
      .toLowerCase()
      .includes(filters.title.toLowerCase());

    const matchesAuthor = book.author
      .toLowerCase()
      .includes(filters.author.toLowerCase());

    const matchesFavorite = filters.onlyFavorite ? book.isFavorite : true;

    return matchesTitle && matchesAuthor && matchesFavorite;
  });

  return (
    <div className={`${styles.bookListBlock} appBlock`}>
      <h2 className="big-h2">BookList</h2>
      {filteredBooks.length === 0 ? (
        <p>No books available</p>
      ) : (
        <ul className={`${styles.bookList}`}>
          {reverseCopy(filteredBooks).map((book, index) => (
            <Book
              book={book}
              index={index}
              key={book.id}
              filters={{
                titleFilter: filters.title,
                authorFilter: filters.author,
              }}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default BookList;
