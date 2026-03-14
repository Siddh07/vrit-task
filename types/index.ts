export type User = {
    id: number
    name: string
    email: string
    company: {
      name: string
    }
  }
  
  export type Post = {
    userId: number
    id: number
    title: string
    body: string
  }
  