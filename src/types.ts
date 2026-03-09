export type User = {
  id: number
  firstName: string
  lastName: string
  email: string
  image: string
  username: string
  age: number
  gender: string
  phone: string
  company?: {
    name: string
    title: string
  }
  address?: {
    city: string
    country: string
  }
}

