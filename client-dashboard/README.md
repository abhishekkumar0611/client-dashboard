# Client Dashboard (React + Tailwind)

A simple, responsive **SaaS-style client dashboard** built using **React, Vite, and Tailwind CSS**. The dashboard displays a list of users, allows searching, pagination, viewing user details, and adding mock users.

---

## 🚀 Setup Steps

### 1️⃣ Clone the repository

```bash
git clone <repo-url>
cd client-dashboard
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the development server

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173
```

---

## 🛠 Tech Stack

* **React** (Functional components & hooks)
* **Vite** (Fast build tool)
* **Tailwind CSS (v3)** for styling
* **Fetch API** for data fetching
* **JSONPlaceholder API** for mock users

---

## 🧠 Approach & Assumptions

### 📌 Approach

* Used **functional components** with `useState` and `useEffect`
* Separated concerns clearly:

  * API logic (`api/userApi.js`)
  * Reusable UI components (`UserCard`, `UserModal`, `Center`)
* Implemented **early returns** for loading, error, and empty states
* Used **Tailwind utility classes** for clean, responsive UI
* Added **client-side search and pagination** using array filtering & slicing
* Mock user creation is handled locally (UI-only)

### 📌 Assumptions

* API does not provide user status, so all users are marked as **Active**
* Add User form does **not persist data** (no backend)
* Pagination and search are handled on the frontend only
* Focus was on clarity, simplicity, and interview-readiness

---

## ✨ Features Implemented

* User list dashboard
* Responsive card layout
* Search users by name
* Pagination
* User details modal
* Add mock user form
* Loading, error, and empty states
* Mobile + desktop responsive UI

---

## 🔮 What I Would Improve with More Time

* 🔍 Advanced search (email, company)
* ✏️ Edit / Delete user functionality
* 💾 Persist mock users using `localStorage`
* ⏳ Skeleton loaders instead of text loaders
* 🌙 Dark mode support
* 🧪 Unit tests (Jest / React Testing Library)
* 🌐 Convert to Next.js for routing & SSR
* ♿ Improve accessibility (ARIA roles, keyboard navigation)

---

## 📄 Notes

This project is designed to reflect **real-world SaaS dashboard patterns** and follows clean code and component-based architecture suitable for interviews and assessments.

---


