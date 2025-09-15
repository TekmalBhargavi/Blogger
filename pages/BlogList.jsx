import React from "react";
import { Link } from "react-router-dom";
import { useBlogs } from "../contexts/BlogContext";

export default function BlogList() {
  const { blogs, deleteBlog } = useBlogs();

  return (
    <div>
      <h2>All Blogs</h2>
      {blogs.length === 0 && <p>No posts yet — create one!</p>}
      <div className="list-group">
        {blogs.map((b) => (
          <div key={b.id} className="list-group-item">
            <div className="d-flex justify-content-between">
              <div>
                <h5>{b.title}</h5>
                <p className="mb-1 text-muted">By {b.author} • {new Date(b.createdAt).toLocaleString()}</p>
                <p className="mb-1">{b.content.slice(0, 180)}{b.content.length > 180 && "..."}</p>
                <Link to={`/blogs/${b.id}`} className="me-2">Read</Link>
              </div>
              <div className="text-end">
                <p className="mb-1">Likes: {b.likes.length}</p>
                <p className="mb-1">Comments: {b.comments.length}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
