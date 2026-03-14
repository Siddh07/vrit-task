'use client';

import { useState } from 'react';
import { z } from 'zod';
import { useAppStore } from '@/lib/store';

const postSchema = z.object({
  title: z.string().min(1, 'Title is required').trim(),
  body: z.string().min(1, 'Body is required').trim(),
});

interface Props {
  userId: number;
}

export default function AddPostForm({ userId }: Props) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [errors, setErrors] = useState<{title?: string; body?: string}>({});
  const { addLocalPost } = useAppStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const result = postSchema.safeParse({ title, body });
    
    if (!result.success) {
      const formattedErrors: {title?: string; body?: string} = {};
      result.error.issues.forEach(issue => {
        const path = issue.path[0] as keyof typeof formattedErrors;
        formattedErrors[path] = issue.message;
      });
      setErrors(formattedErrors);
      return;
    }
    
    setErrors({});
    
    const newPost = {
      userId,
      id: Date.now(),
      title: result.data.title,
      body: result.data.body,
    };
    
    addLocalPost(userId, newPost);
    
    setTitle('');
    setBody('');
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-200 mb-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Add New Post</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${errors.title ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
            placeholder="Post title..."
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
        </div>
        
        <div>
          <label htmlFor="body" className="block text-sm font-medium text-gray-700 mb-1">Body</label>
          <textarea
            id="body"
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors ${errors.body ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'}`}
            placeholder="What's on your mind?"
          />
          {errors.body && <p className="text-red-500 text-sm mt-1">{errors.body}</p>}
        </div>
        
        <button
          type="submit"
          className="bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-6 rounded-lg transition-colors w-full md:w-auto"
        >
          Submit Post
        </button>
      </form>
    </div>
  );
}
