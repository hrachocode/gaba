import type { User } from '../types'
import { UserCard } from './UserCard'

type UserListProps = {
  users: User[]
  isLoading: boolean
  error: string | null
  total: number
  page: number
  limit: number
  search: string
}

export function UserList({
  users,
  isLoading,
  error,
  total,
  page,
  limit,
  search,
}: UserListProps) {
  const start = users.length === 0 ? 0 : (page - 1) * limit + 1
  const end =
    users.length === 0 ? 0 : Math.min(page * limit, total || users.length)

  if (isLoading) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-dashed border-slate-200 bg-white py-10 text-sm text-slate-500">
        Loading users...
      </div>
    )
  }

  if (error) {
    return (
      <section className="flex flex-col gap-4 border-b border-slate-100 bg-slate-50/60 p-4 sm:p-6">
        <div className="rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      </section>
    )
  }

  if (users.length === 0) {
    return (
      <section className="flex flex-col gap-4 border-b border-slate-100 bg-slate-50/60 p-4 sm:p-6">
        <div className="rounded-lg border border-dashed border-slate-200 bg-white px-4 py-10 text-center text-sm text-slate-500">
          {search
            ? 'No users matched your search.'
            : 'No users found. Try reloading the page.'}
        </div>
      </section>
    )
  }

  return (
    <section className="flex flex-col gap-4 border-b border-slate-100 bg-slate-50/60 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Users
          </p>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            {total > 0 ? (
              <>
                Showing <span className="font-semibold text-slate-700">{start}</span>–
                <span className="font-semibold text-slate-700">{end}</span> of{' '}
                <span className="font-semibold text-slate-700">{total}</span>{' '}
                {search ? 'results for your search' : 'users'}
              </>
            ) : (
              'No users to display yet.'
            )}
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:gap-4">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </section>
  )
}

