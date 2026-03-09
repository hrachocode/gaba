import type { User } from '../types'

type UserCardProps = {
  user: User
}

export function UserCard({ user }: UserCardProps) {
  return (
    <article className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white/90 p-4 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(15,23,42,0.12)]">
      <img
        src={user.image}
        alt={`${user.firstName} ${user.lastName}`}
        className="h-14 w-14 shrink-0 rounded-full border border-slate-200 bg-slate-100 object-cover"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="truncate text-sm font-semibold text-slate-900 sm:text-base">
            {user.firstName} {user.lastName}
          </h2>
          <span className="inline-flex items-center rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700 ring-1 ring-sky-100">
            @{user.username}
          </span>
        </div>

        <p className="truncate text-xs text-slate-500 sm:text-sm">
          {user.email}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-slate-500 sm:text-xs">
          {user.company?.name && (
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-medium text-slate-600">
                {user.company.name}
              </span>
              {user.company.title && (
                <span className="hidden text-slate-400 sm:inline">
                  • {user.company.title}
                </span>
              )}
            </span>
          )}

          {user.address?.city && (
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span>
                {user.address.city}, {user.address.country}
              </span>
            </span>
          )}

          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            <span>
              {user.age} y.o., {user.gender}
            </span>
          </span>

          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span>{user.phone}</span>
          </span>
        </div>
      </div>
    </article>
  )
}

