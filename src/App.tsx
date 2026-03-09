import { useEffect, useState } from 'react'
import { UserList } from './components/UserList'
import { Pagination } from './components/Pagination'
import { SearchBar } from './components/SearchBar'
import { useUsers } from './hooks/useUsers'
import { usePagination } from './hooks/usePagination'
import { useDebouncedValue } from './hooks/useDebouncedValue'

function App() {
  const [searchInput, setSearchInput] = useState('')
  const debouncedSearch = useDebouncedValue(searchInput.trim(), 400)
  const [totalForPagination, setTotalForPagination] = useState(0)
  const { page, limit, setPage } = usePagination(totalForPagination, {
    initialPage: 1,
    limit: 10,
  })
  const { users, total, isLoading, error } = useUsers({
    page,
    limit,
    search: debouncedSearch,
  })

  useEffect(() => {
    // When the (debounced) search query changes, reset pagination to first page
    setPage(1)
  }, [debouncedSearch, setPage])

  useEffect(() => {
    // Keep pagination total in sync with async users data total
    setTotalForPagination(total)
  }, [total])

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b bg-white/80 backdrop-blur">
        <div className="container-responsive flex flex-col gap-4 py-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              User Directory
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Browse users from the dummy JSON API. Search by name and navigate
              through pages.
            </p>
          </div>
          <SearchBar
            search={searchInput}
            onSearch={(value) => {
              setSearchInput(value)
            }}
          />
        </div>
      </header>

      <main className="container-responsive py-6 sm:py-8">
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <UserList
            users={users}
            isLoading={isLoading}
            error={error}
            total={total}
            page={page}
            limit={limit}
            search={debouncedSearch}
          />
          <Pagination
            page={page}
            limit={limit}
            total={total}
            isLoading={isLoading}
            onPageChange={setPage}
          />
        </div>
      </main>
    </div>
  )
}

export default App
