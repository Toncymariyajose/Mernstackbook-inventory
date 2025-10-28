import React, { useState } from "react";
import api from "../api";

export default function AddBookForm({ onAdded }) {
  const [form, setForm] = useState({ title: "", author: "", genre: "", price: "", stock: 0, publishedYear: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock || 0, 10) };
      const res = await api.post("/books", payload);
      setForm({ title: "", author: "", genre: "", price: "", stock: 0, publishedYear: "" });
      onAdded(res.data);
    } catch (err) {
      console.error(err);
      alert("Error adding book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="row g-2">
        <div className="col-md-3">
          <input name="title" required className="form-control" placeholder="Title" value={form.title} onChange={handleChange} />
        </div>
        <div className="col-md-2">
          <input name="author" required className="form-control" placeholder="Author" value={form.author} onChange={handleChange} />
        </div>
        <div className="col-md-2">
          <input name="genre" required className="form-control" placeholder="Genre" value={form.genre} onChange={handleChange} />
        </div>
        <div className="col-md-1">
          <input name="price" required type="number" step="0.01" className="form-control" placeholder="Price" value={form.price} onChange={handleChange} />
        </div>
        <div className="col-md-1">
          <input name="stock" type="number" className="form-control" placeholder="Stock" value={form.stock} onChange={handleChange} />
        </div>
        <div className="col-md-1">
          <input name="publishedYear" type="number" className="form-control" placeholder="Year" value={form.publishedYear} onChange={handleChange} />
        </div>
        <div className="col-md-2 d-grid">
          <button className="btn btn-primary" disabled={loading} type="submit">{loading ? 'Adding...' : 'Add Book'}</button>
        </div>
      </div>
    </form>
  );
}
