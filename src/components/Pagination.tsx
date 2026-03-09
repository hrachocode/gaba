import { useMemo } from 'react'

type PaginationProps = {
  page: number
  limit: number
  total: number
  isLoading: boolean
  onPageChange: (page: number) => void
}

export function Pagination({
  page,
  limit,
  total,
  isLoading,
  onPageChange,
}: PaginationProps) {
  const totalPages = useMemo(
    () => (total > 0 ? Math.ceil(total / limit) : 0),
    [total, limit],
  )

  const displayedPages = useMemo(() => {
    const pages: number[] = []
    const maxButtons = 5

    if (totalPages <= maxButtons) {
      for (let i = 1; i <= totalPages; i += 1) {
        pages.push(i)
      }
      return pages
    }

    let start = Math.max(1, page - 2)
    let end = Math.min(totalPages, page + 2)

    if (start === 1) {
      end = maxButtons
    } else if (end === totalPages) {
      start = totalPages - maxButtons + 1
    }

    for (let i = start; i <= end; i += 1) {
      pages.push(i)
    }

    return pages
  }, [page, totalPages])

  if (totalPages <= 1) {
    return null
  }

  const canGoPrev = page > 1
  const canGoNext = page < totalPages

  const handleChangePage = (nextPage: number) => {
    if (nextPage < 1 || nextPage > totalPages || nextPage === page) return
    onPageChange(nextPage)
  }

  return (
    <footer className="flex flex-col gap-4 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p className="text-xs text-slate-500 sm:text-sm">
        Page{' '}
        <span className="font-semibold text-slate-700">
          {page} of {totalPages}
        </span>
      </p>

      <div className="inline-flex items-center justify-center gap-1.5">
        <button
          type="button"
          disabled={!canGoPrev || isLoading}
          onClick={() => handleChangePage(page - 1)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {"<"} Prev
        </button>

        <div className="flex items-center gap-1">
          {displayedPages[0] > 1 && (
            <>
              <button
                type="button"
                onClick={() => handleChangePage(1)}
                className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                1
              </button>
              {displayedPages[0] > 2 && (
                <span className="px-1 text-xs text-slate-400">...</span>
              )}
            </>
          )}

          {displayedPages.map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              disabled={isLoading}
              onClick={() => handleChangePage(pageNumber)}
              className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-xs font-medium shadow-sm transition ${
                pageNumber === page
                  ? 'border-sky-600 bg-sky-600 text-white shadow-[0_4px_14px_rgba(2,132,199,0.3)]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {pageNumber}
            </button>
          ))}

          {displayedPages[displayedPages.length - 1] < totalPages && (
            <>
              {displayedPages[displayedPages.length - 1] < totalPages - 1 && (
                <span className="px-1 text-xs text-slate-400">...</span>
              )}
              <button
                type="button"
                onClick={() => handleChangePage(totalPages)}
                className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg border border-slate-200 bg-white px-2 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                {totalPages}
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          disabled={!canGoNext || isLoading}
          onClick={() => handleChangePage(page + 1)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next {">"}
        </button>
      </div>
    </footer>
  )
}

