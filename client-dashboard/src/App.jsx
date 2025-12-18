import React, { useState, useEffect } from "react";
import { fetchUsers } from "./api/userApi";
import UserCard from "./components/userCard";
import UserModal from "./components/UserModel";


const USERS_PER_PAGE = 6;

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  

  useEffect(() => {
    fetchUsers()
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
  const paginatedUsers = filteredUsers.slice(
    (page - 1) * USERS_PER_PAGE,
    page * USERS_PER_PAGE
  );

  const addMockUser = (e) => {
    e.preventDefault();
    const form = e.target;

    const newUser = {
      id: Date.now(),
      name: form.name.value,
      email: form.email.value,
      phone: "123-456-7890",
      website: "example.com",
      company: { name: "Mock Company" },
    };
    setUsers([newUser, ...users]);
    form.reset();
  };

  if (loading) return <Center text="Loading users..." />;
  if (error) return <Center text="Failed to load users" />;
  if (users.length === 0) return <Center text="No users found" />;

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h2 className="text-2xl font-bold mb-6">Client Dashboard</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        className="w-full mb-4 p-2 rounded border"
      />

      {/* Add User */}
      <form
        onSubmit={addMockUser}
        className="bg-white p-4 rounded-xl shadow mb-6"
      >
        <h3 className="font-semibold mb-2">Add Mock User</h3>
        <div className="flex gap-2 flex-col sm:flex-row">
          <input
            name="name"
            placeholder="Name"
            required
            className="p-2 border rounded w-full"
          />
          <input
            name="email"
            placeholder="Email"
            required
            className="p-2 border rounded w-full"
          />
          <button className="bg-gray-900 text-white px-4 py-2 rounded">
            Add
          </button>
        </div>
      </form>

      {/* Users */}
      {paginatedUsers.length === 0 ? (
        <Center text="No users found" />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onClick={() => setSelectedUser(user)}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`px-3 py-1 rounded ${
                page === i + 1 ? "bg-gray-900 text-white" : "bg-white border"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            onClick={() => setSelectedUser(user)}
          />
        ))}
      </div>

      {selectedUser && (
        <UserModal user={selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
}
function Center({ text }) {
  return (
    <div className="min-h-screen flex items-center justify-center text-gray-600">
       <p className="text-center text-gray-600 text-sm sm:text-base md:text-lg">
        {text}
      </p>
    </div>
  );
}

export default App;
