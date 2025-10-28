This folder contains React component sources and instructions for running the frontend for the Book Inventory MERN app.

Quick options to get started:

1) Create a Vite React app and copy the `src/` files here:

  npm create vite@latest frontend -- --template react
  cd frontend
  npm install
  # copy the files from this `frontend/src` into the created project's src/
  npm install axios bootstrap
  npm run dev

2) Or create a Create React App and copy the files into `src/`.

Files provided here:
- `src/api.js` — Axios instance
- `src/App.jsx` — main app wiring
- `src/main.jsx` — entry point
- `src/index.css` — small styling
- `src/components/AddBookForm.jsx`
- `src/components/BookList.jsx`
- `src/components/EditBookModal.jsx`
- `src/components/DeleteConfirm.jsx`

Notes:
- The frontend expects the backend API at `http://localhost:5000/api/books`.
- Run the backend (`npm install` then `npm run start` from backend/) before using the frontend.
