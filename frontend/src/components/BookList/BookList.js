import "../../App.css";
import styles from "./BookList.module.css";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { selectBooks } from "../../redux/slices/booksSlice";
import { selectFilters } from "../../redux/slices/filterSlice";
import {
  selectBooksPaginator,
  updatePageNumber,
} from "../../redux/slices/paginationSlice";
import { getElementsForPage } from "../../utils/paginationHelpers";
import Book from "./Book";
import BooksPaginator from "./BooksPaginator";
import { reverseCopy } from "../../utils/helpers";

function BookList() {
  const dispatch = useDispatch();

  const books = useSelector(selectBooks);
  const filters = useSelector(selectFilters);
  const { currentPage, elementsPerPage } = useSelector(selectBooksPaginator);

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

  useEffect(() => {
    dispatch(
      updatePageNumber({
        paginatorName: "books",
        elementsAmount: filteredBooks.length,
      })
    );
  }, [dispatch, filteredBooks.length]);

  const booksOnPage = getElementsForPage(
    currentPage,
    elementsPerPage,
    reverseCopy(filteredBooks)
  );

  return (
    <div className={`${styles.bookListBlock} appBlock`}>
      <h2 className="big-h2">BookList</h2>
      {booksOnPage.length === 0 ? (
        <p>No books available</p>
      ) : (
        <ul className={`${styles.bookList}`}>
          {booksOnPage.map((book, index) => (
            <Book
              book={book}
              index={(currentPage - 1) * elementsPerPage + index}
              key={book.id}
              filters={{
                titleFilter: filters.title,
                authorFilter: filters.author,
              }}
            />
          ))}
        </ul>
      )}

      {booksOnPage.length > 0 ? (
        <BooksPaginator
          elementsAmount={filteredBooks.length}
          currentPage={currentPage}
          elementsPerPage={elementsPerPage}
        />
      ) : (
        ""
      )}
    </div>
  );
}

export default BookList;
