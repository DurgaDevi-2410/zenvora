import React from "react";
import "./Pagination.css";

const Pagination = ({ page, totalPages, pageHandler }) => {
  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      // show all pages if <=7
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      // first page
      pages.push(1);

      if (page > 4) pages.push("...");

      // middle pages
      const start = Math.max(2, page - 1);
      const end = Math.min(totalPages - 1, page + 1);
      for (let i = start; i <= end; i++) pages.push(i);

      if (page < totalPages - 3) pages.push("...");

      // last page
      pages.push(totalPages);
    }
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="pagination">
      <button
        onClick={() => page > 1 && pageHandler(page - 1)}
        disabled={page === 1}
        className="prev-next"
      >
        Prev
      </button>

      {pageNumbers.map((p, index) =>
        p === "..." ? (
          <span key={index} className="ellipsis">
            ...
          </span>
        ) : (
          <button
            key={index}
            onClick={() => pageHandler(p)}
            className={p === page ? "active" : ""}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => page < totalPages && pageHandler(page + 1)}
        disabled={page === totalPages}
        className="prev-next"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
