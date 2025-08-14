import styles from "./BooksPaginator.module.css";
import { useDispatch } from "react-redux";
import {
  setFirstPage,
  setLastPage,
  setPage,
} from "../../redux/slices/paginationSlice";
import { getMaxPageNumber } from "../../utils/paginationHelpers";
import {
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
  FaAngleLeft,
  FaAngleRight,
} from "react-icons/fa";

function BooksPaginator({ elementsAmount, currentPage, elementsPerPage }) {
  const dispatch = useDispatch();

  const totalPages = getMaxPageNumber(elementsPerPage, elementsAmount);

  function changePageNumber(newPageNumber) {
    dispatch(
      setPage({
        paginatorName: "books",
        elementsAmount,
        pageNumber: newPageNumber,
      })
    );
  }

  return (
    <div className={styles.pagination}>
      <button
        aria-label="First page"
        onClick={() => dispatch(setFirstPage("books"))}
        disabled={currentPage === 1}
      >
        <FaAngleDoubleLeft />
      </button>

      <button
        aria-label="Previous page"
        onClick={() => changePageNumber(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <FaAngleLeft />
      </button>

      <span className={styles.pageInfo}>
        {currentPage} / {totalPages}
      </span>

      <button
        aria-label="Next page"
        onClick={() => changePageNumber(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <FaAngleRight />
      </button>

      <button
        aria-label="Last page"
        onClick={() =>
          dispatch(setLastPage({ paginatorName: "books", elementsAmount }))
        }
        disabled={currentPage === totalPages}
      >
        <FaAngleDoubleRight />
      </button>
    </div>
  );
}

export default BooksPaginator;
