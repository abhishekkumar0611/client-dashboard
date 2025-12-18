import React from "react";

function UserModal({ user, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-full max-w-md rounded-xl p-6">
        <h3 className="text-xl font-semibold mb-4">User Details</h3>
        <div className="space-y-2 text-sm">
          <p>
            <b>Name:</b> {user.name}
          </p>
          <p>
            <b>Email:</b> {user.email}
          </p>
          <p>
            <b>Phone:</b> {user.phone}
          </p>
          <p>
            <b>Website:</b> {user.website}
          </p>
          <p>
            <b>Company:</b> {user.company.name}
          </p>
        </div>
        <button
          onClick={onClose}
          className="mt-6 w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default UserModal;
