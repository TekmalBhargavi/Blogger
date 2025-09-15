import React from "react";
import { Link } from "react-router-dom";
import { useBlogs } from "../contexts/BlogContext";
import { useAuth } from "../contexts/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const { blogs, deleteBlog } = useBlogs();

  const my = blogs.filter((b) => b.author === user.username);

  return (
    <div>
      <h2>{user.username}'s Profile</h2>
      <p>Your posts ({my.length})</p>
      {my.length === 0 ? <p>No posts yet.</p> : (
        <div className="list-group">
          {my.map((b) => (
            <div key={b.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <Link to={`/blogs/${b.id}`}><strong>{b.title}</strong></Link>
                <div className="text-muted small">Created {new Date(b.createdAt).toLocaleString()}</div>
              </div>
              <div>
                <Link className="btn btn-sm btn-outline-primary me-2" to={`/edit/${b.id}`}>Edit</Link>
                <button className="btn btn-sm btn-danger" onClick={() => { if (window.confirm("Delete post?")) deleteBlog(b.id); }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
