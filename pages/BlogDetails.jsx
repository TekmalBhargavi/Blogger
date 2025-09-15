import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useBlogs } from "../contexts/BlogContext";
import { useAuth } from "../contexts/AuthContext";

export default function BlogDetails() {
  const { id } = useParams();
  const { blogs, addComment, toggleLike, deleteBlog } = useBlogs();
  const { user } = useAuth();
  const nav = useNavigate();
  const blog = blogs.find((b) => b.id === id);
  const [text, setText] = useState("");

  if (!blog) return <p>Post not found.</p>;

  const handleComment = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addComment(id, text.trim());
    setText("");
  };

  const handleDelete = () => {
    if (!window.confirm("Delete this post?")) return;
    deleteBlog(id);
    nav("/");
  };

  const liked = user ? blog.likes.includes(user.id) : false;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <h2>{blog.title}</h2>
          <p className="text-muted">By {blog.author} • {new Date(blog.createdAt).toLocaleString()}</p>
        </div>
        <div>
          {user && user.username === blog.author && (
            <>
              <Link to={`/edit/${id}`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
              <button className="btn btn-sm btn-danger" onClick={handleDelete}>Delete</button>
            </>
          )}
        </div>
      </div>

      <p>{blog.content}</p>

      <div className="my-3">
        <button className="btn btn-outline-primary me-2" onClick={() => toggleLike(id)}>
          {liked ? "Unlike" : "Like"} ({blog.likes.length})
        </button>
      </div>

      <hr />
      <h5>Comments ({blog.comments.length})</h5>
      <ul className="list-group mb-3">
        {blog.comments.map((c) => (
          <li key={c.id} className="list-group-item">
            <strong>{c.author}</strong> <small className="text-muted">• {new Date(c.createdAt).toLocaleString()}</small>
            <div>{c.text}</div>
          </li>
        ))}
      </ul>

      <form onSubmit={handleComment}>
        <div className="mb-2">
          <textarea className="form-control" value={text} onChange={(e) => setText(e.target.value)} placeholder={user ? "Write a comment..." : "Login to comment"} rows="3" disabled={!user} />
        </div>
        <button className="btn btn-primary" disabled={!user || !text.trim()}>Add Comment</button>
      </form>
    </div>
  );
}
