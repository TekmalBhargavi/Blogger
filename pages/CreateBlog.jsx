import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useBlogs } from "../contexts/BlogContext";
import { useAuth } from "../contexts/AuthContext";

export default function CreateBlog({ editMode = false }) {
  const { id } = useParams();
  const { blogs, addBlog, updateBlog } = useBlogs();
  const { user } = useAuth();
  const nav = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editMode && id) {
      const b = blogs.find((x) => x.id === id);
      if (b) {
        if (b.author !== user?.username) {
          nav("/");
          return;
        }
        setTitle(b.title);
        setContent(b.content);
      }
    }
  }, [editMode, id, blogs, user, nav]);

  const validate = () => {
    const e = {};
    if (!title.trim()) e.title = "Title required";
    else if (title.trim().length < 5) e.title = "Title must be at least 5 chars";
    if (!content.trim()) e.content = "Content required";
    else if (content.trim().length < 20) e.content = "Content must be at least 20 chars";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handle = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    if (editMode) {
      updateBlog(id, { title: title.trim(), content: content.trim() });
      nav(`/blogs/${id}`);
    } else {
      const newId = addBlog({ title: title.trim(), content: content.trim() });
      nav(`/blogs/${newId}`);
    }
  };

  return (
    <div className="card p-4">
      <h3>{editMode ? "Edit Blog" : "Create Blog"}</h3>
      <form onSubmit={handle}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="form-control" />
          {errors.title && <small className="text-danger">{errors.title}</small>}
        </div>

        <div className="mb-3">
          <label className="form-label">Content</label>
          <textarea value={content} onChange={(e) => setContent(e.target.value)} className="form-control" rows="8" />
          {errors.content && <small className="text-danger">{errors.content}</small>}
        </div>

        <button className="btn btn-primary">{editMode ? "Update" : "Create"}</button>
      </form>
    </div>
  );
}
