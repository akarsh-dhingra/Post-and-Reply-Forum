"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import axios from "axios";
import { useEffect, useState } from "react";

type FormValues = {
  name: string;
  content: string;
};

type ReplyValues = {
  replyCont: string;
  replyUser?: string;
};

type Reply = {
  id: number;
  replyCont: string;
  replyUser?: string;
};

type Post = {
  id: number;
  name: string;
  content: string;
  upvotes:number,
  _count?: {
    replies: number;
  };
};

export default function Posts() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
  const [posts, setPosts] = useState<Post[]>([]);
  const [replies, setReplies] = useState<Record<number, Reply[]>>({});
  const [replyInputs, setReplyInputs] = useState<Record<number, string>>({});
  const [expandedPosts, setExpandedPosts] = useState<Set<number>>(new Set());


  const fetchPosts = async () => {
    const res = await axios.get("/api/posts");
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);


  const fetchReplies = async (postId: number) => {
    try {
      const res = await axios.get(`/api/posts/${postId}/replies`);
      setReplies((prev) => ({ ...prev, [postId]: res.data }));
    } catch (error) {
      console.error("Error fetching replies:", error);
    }
  };


  const toggleReplies = (postId: number) => {
    const newSet = new Set(expandedPosts);
    if (newSet.has(postId)) {
      newSet.delete(postId);
    } else {
      newSet.add(postId);
      fetchReplies(postId);
    }
    setExpandedPosts(newSet);
  };


  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    try {
      await axios.post("/api/posts", {
        username: data.name,
        content: data.content,
      });
      alert("Form submitted successfully!");
      fetchPosts(); // refresh posts
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

const handleUpvote = async (postId: number) => {
  try {
    const res = await axios.post(`/api/posts/${postId}/upvotes`);
    const newCount = res.data.upvotes;

    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, upvotes: newCount } : p))
    );
  } catch (error) {
    console.error("Error upvoting:", error);
  }
};
  const handleReplySubmit = async (postId: number) => {
    const replyCont = replyInputs[postId];
    if (!replyCont?.trim()) return alert("Reply cannot be empty");

    try {
      const res = await axios.post(`/api/posts/${postId}/replies`, {
        replyCont,
        replyUser: "Guest",
      });

      setReplies((prev) => ({
        ...prev,
        [postId]: [...(prev[postId] || []), res.data],
      }));


      setReplyInputs((prev) => ({ ...prev, [postId]: "" }));


      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, _count: { replies: (p._count?.replies || 0) + 1 } }
            : p
        )
      );
    } catch (error) {
      console.error("Error posting reply:", error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-4">All Posts</h1>

      {/* 🟢 New Post Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full max-w-md mb-10">
        <div>
          <label>Username</label>
          <input
            {...register("name", { required: "Name is required" })}
            type="text"
            placeholder="Enter your username"
            className="border p-2 rounded w-full"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <label>Content</label>
          <input
            {...register("content", {
              required: "Content is required",
              maxLength: { value: 200, message: "Max 200 characters" },
            })}
            type="text"
            placeholder="Enter your content"
            className="border p-2 rounded w-full"
          />
          {errors.content && <p className="text-red-500">{errors.content.message}</p>}
        </div>

        <input
          type="submit"
          value="Submit"
          className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer"
        />
      </form>

      {/* 🟣 Posts List */}
      <div className="w-full max-w-2xl">
        <h2 className="text-xl font-semibold mb-2">Submitted Posts:</h2>
        {posts.length === 0 ? (
          <p>No posts yet.</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="border p-4 rounded mb-4 shadow-sm">
              <p className="mb-2">
                <strong>{post.name}</strong>: {post.content}
              </p>


              <button
                onClick={() => toggleReplies(post.id)}
                className="text-sm text-blue-600 hover:underline"
              >
                💬 {post._count?.replies ?? 0} Replies
              </button>
                <button
    onClick={() => handleUpvote(post.id)}
    className="text-sm text-green-600 hover:underline flex items-center gap-1"
  >
    ⬆️ Upvote ({post.upvotes ?? 0})
  </button>

              {expandedPosts.has(post.id) && (
                <div className="mt-3 ml-4 border-l pl-3">
                  <h3 className="font-semibold mb-2">Replies</h3>

                  {replies[post.id]?.length ? (
                    replies[post.id].map((reply) => (
    <div
      key={reply.id}
      className="border rounded-md p-3 mb-2 bg-gray-100 text-gray-800 shadow-sm"
    >
      <p className="text-sm">
        <strong className="text-blue-600">{reply.replyUser || "Guest"}:</strong>{" "}
        {reply.replyCont}
      </p>
    </div>
                    ))
                  ) : (
  <p className="text-sm text-gray-400 italic">No replies yet.</p>
                  )}


                  <div className="flex gap-2 mt-3">
                    <input
                      type="text"
                      placeholder="Write a reply..."
                      value={replyInputs[post.id] || ""}
                      onChange={(e) =>
                        setReplyInputs((prev) => ({
                          ...prev,
                          [post.id]: e.target.value,
                        }))
                      }
                      className="border p-2 rounded flex-1 text-sm"
                    />
                    <button
                      onClick={() => handleReplySubmit(post.id)}
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
