type SearchBarProps = {
  search: string
  onSearch: (value: string) => void
}

export function SearchBar({ search, onSearch }: SearchBarProps) {
  return (
    <div className="flex w-full items-center gap-2 sm:w-80">
      <div className="relative flex-1">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
          🔍
        </span>
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          className="block w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition hover:bg-white focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-100"
        />
      </div>
    </div>
  )
}

