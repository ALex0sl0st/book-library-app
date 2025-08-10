import styles from "./Book.module.css";
import BookActionsBlock from "./BookActionsBlock";

function Book({ book, index }) {
  const { title, author, isFavorite, id, addType } = book;

  return (
    <li className={styles.book}>
      <div>
        {index + 1}. {title} by <span className={styles.author}>{author}</span>{" "}
        ({addType})
      </div>
      <BookActionsBlock isFavorite={isFavorite} id={id} />
    </li>
  );
}

export default Book;
