import styles from "./BookActionButton.module.css";

function BookActionButton({ children, onClick = () => {}, className = "" }) {
  return (
    <button
      className={`${styles.actionButton} ${className}`}
      type="submit"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default BookActionButton;
