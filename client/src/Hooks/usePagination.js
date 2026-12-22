import { useEffect, useMemo, useState } from 'react';

// Simple client-side pagination: slices `items` into pages of `pageSize`.
// Resets to page 1 whenever the length of `items` changes (e.g. after a filter/delete).
export function usePagination(items, pageSize = 8) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  useEffect(() => {
    setPage(1);
  }, [items.length]);

  const paginatedItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, page, pageSize]);

  return { page, setPage, totalPages, paginatedItems };
}
