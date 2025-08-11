import styles from "./Book.module.css";
import BookActionsBlock from "./BookActionsBlock";

function Book({ book, index, filters }) {
  const { title, author, isFavorite, id, addType } = book;
  const { titleFilter, authorFilter } = filters;

  const highlightMatch = (text, filter) => {
    if (!filter) return text;

    const regex = new RegExp(`(${filter})`, "gi");

    return text.split(regex).map((substring, i) => {
      if (substring.toLowerCase() === filter.toLowerCase()) {
        return (
          <span key={i} className={styles.highlight}>
            {substring}
          </span>
        );
      }
      return substring;
    });
  };

  return (
    <li className={styles.book}>
      <div>
        {index + 1}. {highlightMatch(title, titleFilter)} by{" "}
        <span className={styles.author}>
          {highlightMatch(author, authorFilter)}
        </span>{" "}
        ({addType})
      </div>
      <BookActionsBlock isFavorite={isFavorite} id={id} />
    </li>
  );
}

export default Book;
