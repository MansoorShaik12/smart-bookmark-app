export interface User {
  id: string
  email?: string
}

export interface Bookmark {
  id: string
  title: string
  url: string
  created_at: string
  user_id: string
}
