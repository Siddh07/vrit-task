"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { User } from "@/types";

interface Props {
  initialUsers: User[];
}

export default function UserListClient({ initialUsers }: Props) {
  const { users, setUsers, searchQuery, setSearchQuery } = useAppStore();

  useEffect(() => {
    if (users.length === 0) {
      setUsers(initialUsers);
    }
  }, [initialUsers, setUsers]);

  const lowerQuery = searchQuery.toLowerCase();
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(lowerQuery) ||
      user.email.toLowerCase().includes(lowerQuery),
  );

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 tracking-tight">
        User Directory
      </h1>

      <div className="mb-8 max-w-lg">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full p-3 md:p-4 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-700 bg-white"
        />
      </div>

      {filteredUsers.length === 0 ? (
        <div className="bg-gray-50 rounded-xl p-8 text-center border border-gray-200">
          <p className="text-gray-500 text-lg">No users found.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col justify-between group"
            >
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {user.name}
                </h2>
                <p className="text-gray-500 mb-4">{user.email}</p>
                <div className="inline-block bg-blue-50 text-blue-800 text-xs px-3 py-1 rounded-full font-medium mb-4">
                  {user.company.name}
                </div>
              </div>
              <Link
                href={`/users/${user.id}`}
                className="mt-4 block w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 px-4 rounded-xl text-center transition-colors"
              >
                View Posts
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
