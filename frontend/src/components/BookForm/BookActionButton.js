import styles from "./BookActionButton.module.css";

function BookActionButton({
  children,
  onClick = () => {},
  className = "",
  buttonType = "submit",
}) {
  return (
    <button
      className={`${styles.actionButton} ${className}`}
      type={buttonType}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default BookActionButton;
