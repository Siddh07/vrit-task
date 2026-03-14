"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { Post } from "@/types";
import AddPostForm from "./AddPostForm";

interface Props {
  userId: number;
  initialPosts: Post[];
}

export default function UserPostsClient({ userId, initialPosts }: Props) {
  const { fetchedPosts, setFetchedPosts, localPosts } = useAppStore();
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  useEffect(() => {
    if (!fetchedPosts[userId]) {
      setFetchedPosts(userId, initialPosts);
    }
  }, [userId]);

  const allPosts = [
    ...(localPosts[userId] || []),
    ...(fetchedPosts[userId] || []),
  ];

  const totalPages = Math.ceil(allPosts.length / postsPerPage) || 1;
  const currentPosts = allPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage,
  );

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
          User Posts
        </h1>
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-800 font-medium bg-blue-50 px-4 py-2 rounded-lg"
        >
          &larr; Back to Directory
        </Link>
      </div>

      <AddPostForm userId={userId} />

      <div className="mt-8 space-y-6">
        {currentPosts.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No posts available.</p>
        ) : (
          currentPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {post.title}
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {post.body}
              </p>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="mt-10 flex justify-between items-center bg-white p-4 rounded-xl border border-gray-200">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-5 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 font-medium transition-colors"
          >
            Previous
          </button>
          <span className="text-gray-600 font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-5 py-2.5 bg-white border border-gray-300 rounded-lg text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 font-medium transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
