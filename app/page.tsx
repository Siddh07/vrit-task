import UserListClient from "@/components/UserListClient"
import { fetchUsers } from "@/lib/api"

export default async function HomePage() {
  const users = await fetchUsers()

  return (
    <main className="min-h-screen bg-gray-50">
      <UserListClient initialUsers={users} />
    </main>
  );
}
