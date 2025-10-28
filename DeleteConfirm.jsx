import React from "react";

export default function DeleteConfirm({ book, onCancel, onConfirm }) {
  if (!book) return null;
  return (
    <div className="modal d-block" tabIndex={-1} role="dialog">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Confirm Delete</h5>
            <button type="button" className="btn-close" aria-label="Close" onClick={onCancel}></button>
          </div>
          <div className="modal-body">
            <p>Are you sure you want to delete <strong>{book.title}</strong> by {book.author}?</p>
          </div>
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
            <button className="btn btn-danger" onClick={() => onConfirm(book)}>Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
}
