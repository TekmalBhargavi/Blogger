import React, { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuid } from "uuid";
import { useAuth } from "./AuthContext";

const BlogContext = createContext();
const LS = "bp_blogs_v1";

const sampleBlogs = [
  {
    id: "1",
    title: "Welcome to Your Blog",
    content: "This is a starter post. Edit or delete it, or create a new one!",
    author: "admin",
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
    likes: [], // array of user ids
    comments: [
      { id: uuid(), author: "admin", text: "First comment!", createdAt: Date.now() - 1000 * 60 * 60 },
    ],
  },
];

export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const raw = localStorage.getItem(LS);
    if (raw) setBlogs(JSON.parse(raw));
    else setBlogs(sampleBlogs);
  }, []);

  useEffect(() => {
    localStorage.setItem(LS, JSON.stringify(blogs));
  }, [blogs]);

  const addBlog = ({ title, content }) => {
    const b = {
      id: uuid(),
      title,
      content,
      author: user?.username || "anonymous",
      createdAt: Date.now(),
      likes: [],
      comments: [],
    };
    setBlogs((s) => [b, ...s]);
    return b.id;
  };

  const updateBlog = (id, { title, content }) => {
    setBlogs((s) => s.map((b) => (b.id === id ? { ...b, title, content } : b)));
  };

  const deleteBlog = (id) => setBlogs((s) => s.filter((b) => b.id !== id));

  const addComment = (blogId, text) => {
    const comment = { id: uuid(), text, author: user?.username || "anonymous", createdAt: Date.now() };
    setBlogs((s) => s.map((b) => (b.id === blogId ? { ...b, comments: [...b.comments, comment] } : b)));
  };

  const toggleLike = (blogId) => {
    if (!user) return;
    setBlogs((s) =>
      s.map((b) => {
        if (b.id !== blogId) return b;
        const has = b.likes.includes(user.id);
        return { ...b, likes: has ? b.likes.filter((x) => x !== user.id) : [...b.likes, user.id] };
      })
    );
  };

  return (
    <BlogContext.Provider value={{ blogs, addBlog, updateBlog, deleteBlog, addComment, toggleLike }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlogs = () => useContext(BlogContext);
