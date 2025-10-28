import React, { useState, useEffect } from "react";
import api from "../api";

export default function EditBookModal({ book, onClose, onUpdated }) {
  const [form, setForm] = useState(book || {});
  useEffect(() => setForm(book || {}), [book]);

  if (!book) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, price: parseFloat(form.price), stock: parseInt(form.stock || 0, 10) };
      const res = await api.put(`/books/${book._id}`, payload);
      onUpdated(res.data);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Error updating book");
    }
  };

  return (
    <div className="modal d-block" tabIndex={-1} role="dialog">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Edit Book</h5>
            <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-2">
                <input name="title" required className="form-control" placeholder="Title" value={form.title || ''} onChange={handleChange} />
              </div>
              <div className="mb-2">
                <input name="author" required className="form-control" placeholder="Author" value={form.author || ''} onChange={handleChange} />
              </div>
              <div className="mb-2">
                <input name="genre" required className="form-control" placeholder="Genre" value={form.genre || ''} onChange={handleChange} />
              </div>
              <div className="mb-2 row g-2">
                <div className="col">
                  <input name="price" required type="number" step="0.01" className="form-control" placeholder="Price" value={form.price || ''} onChange={handleChange} />
                </div>
                <div className="col">
                  <input name="stock" type="number" className="form-control" placeholder="Stock" value={form.stock || 0} onChange={handleChange} />
                </div>
              </div>
              <div className="mb-2">
                <input name="publishedYear" type="number" className="form-control" placeholder="Year" value={form.publishedYear || ''} onChange={handleChange} />
              </div>
              <div className="d-flex justify-content-end">
                <button className="btn btn-secondary me-2" type="button" onClick={onClose}>Cancel</button>
                <button className="btn btn-primary" type="submit">Save</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
