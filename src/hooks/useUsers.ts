import { useEffect, useState } from 'react'
import type { User } from '../types'
import { BASE_URL } from '../config'

type UsersResponse = {
  users: User[]
  total: number
  skip: number
  limit: number
}

type UseUsersParams = {
  page: number
  limit: number
  search: string
}

type UseUsersResult = {
  users: User[]
  total: number
  isLoading: boolean
  error: string | null
}

export function useUsers({ page, limit, search }: UseUsersParams): UseUsersResult {
  const [users, setUsers] = useState<User[]>([])
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isCancelled = false
    const controller = new AbortController()
    const skip = (page - 1) * limit

    async function load() {
      setIsLoading(true)
      setError(null)

      try {
        const endpoint =
          search.trim().length > 0
            ? `${BASE_URL}/users/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
            : `${BASE_URL}/users?limit=${limit}&skip=${skip}`

        const response = await fetch(endpoint, { signal: controller.signal })

        if (!response.ok) {
          throw new Error('Failed to load users. Please try again.')
        }

        const data = (await response.json()) as UsersResponse

        if (isCancelled) return

        setUsers(data.users)
        setTotal(data.total)
        setError(null)
      } catch (error) {
        if (isCancelled || error instanceof DOMException) {
          return
        }
        const message =
          error instanceof Error ? error.message : 'Unexpected error occurred.'
        setUsers([])
        setTotal(0)
        setError(message)
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    load()

    return () => {
      isCancelled = true
      controller.abort()
    }
  }, [page, limit, search])

  return { users, total, isLoading, error }
}

