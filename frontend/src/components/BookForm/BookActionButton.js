import styles from "./BookActionButton.module.css";

function BookActionButton({
  children,
  onClick = () => {},
  className = "",
  buttonType = "submit",
  disabled = false,
}) {
  return (
    <button
      className={`${styles.actionButton} ${className}`}
      type={buttonType}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default BookActionButton;
