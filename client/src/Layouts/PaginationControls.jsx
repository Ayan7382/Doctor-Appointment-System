function PaginationControls({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination-controls">
      <button
        className="btn-small"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        <i className="ri-arrow-left-s-line"></i> Prev
      </button>
      <span className="pagination-status">Page {page} of {totalPages}</span>
      <button
        className="btn-small"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next <i className="ri-arrow-right-s-line"></i>
      </button>
    </div>
  );
}

export default PaginationControls;
