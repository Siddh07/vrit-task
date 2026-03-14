import UserPostsClient from "@/components/UserPostsClient";
import { fetchPosts } from "@/lib/api";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function UserPostsPage({ params }: PageProps) {
  const resolvedParams = await params;
  const userId = parseInt(resolvedParams.id, 10);
  const posts = await fetchPosts(userId);

  return (
    <main className="min-h-screen bg-gray-50">
      <UserPostsClient userId={userId} initialPosts={posts} />
    </main>
  );
}
