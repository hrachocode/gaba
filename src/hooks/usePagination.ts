import { useCallback, useMemo, useState } from 'react'

type UsePaginationParams = {
  initialPage?: number
  limit?: number
}

export function usePagination(
  total: number,
  { initialPage = 1, limit = 10 }: UsePaginationParams = {},
) {
  const [page, setPage] = useState(initialPage)

  const totalPages = useMemo(
    () => (total > 0 ? Math.ceil(total / limit) : 0),
    [total, limit],
  )

  const canGoPrev = page > 1
  const canGoNext = totalPages > 0 && page < totalPages

  const goToPage = useCallback(
    (nextPage: number) => {
      if (nextPage < 1 || (totalPages > 0 && nextPage > totalPages)) return
      setPage(nextPage)
    },
    [totalPages],
  )

  return {
    page,
    limit,
    totalPages,
    canGoPrev,
    canGoNext,
    setPage: goToPage,
  }
}

