import React, { useEffect, useState } from "react";
import api from "./api";
import AddBookForm from "./components/AddBookForm";
import BookList from "./components/BookList";
import EditBookModal from "./components/EditBookModal";
import DeleteConfirm from "./components/DeleteConfirm";
import "./index.css";

export default function App() {
  const [books, setBooks] = useState([]);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const load = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load books");
    }
  };

  useEffect(() => { load(); }, []);

  const handleAdded = (book) => setBooks((s) => [book, ...s]);
  const handleUpdated = (updated) => setBooks((s) => s.map((b) => (b._id === updated._id ? updated : b)));
  const handleDeleted = (deletedId) => setBooks((s) => s.filter((b) => b._id !== deletedId));

  const confirmDelete = async (book) => {
    try {
      await api.delete(`/books/${book._id}`);
      handleDeleted(book._id);
      setDeleting(null);
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Book Inventory</h2>

      <AddBookForm onAdded={handleAdded} />

      <BookList books={books} onEdit={(b) => setEditing(b)} onDelete={(b) => setDeleting(b)} />

      {editing && <EditBookModal book={editing} onClose={() => setEditing(null)} onUpdated={handleUpdated} />}
      {deleting && <DeleteConfirm book={deleting} onCancel={() => setDeleting(null)} onConfirm={confirmDelete} />}
    </div>
  );
}
