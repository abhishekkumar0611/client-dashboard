import React from "react";

function UserCard({ user, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white p-4 rounded-xl shadow hover:shadow-md cursor-pointer transition"
    >
      <h3 className="text-lg font-semibold">{user.name}</h3>
      <p className="text-sm text-gray-600">{user.email}</p>
      <span className="inline-block mt-2 text-xs px-2 py-1 rounded bg-green-100 text-green-700">
        Active
      </span>
    </div>
  )
}

export default UserCard