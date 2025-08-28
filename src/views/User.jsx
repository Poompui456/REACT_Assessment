import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

const User = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-tr from-sky-200 via-white to-emerald-200 p-8">
      <div className="max-w-6/12 mx-auto bg-white p-8 rounded-xl shadow-xl">
        <h1 className="text-3xl font-bold mb-6 text-center">User List</h1>

        <input
          type="text"
          placeholder="Search by name..."
          className="w-full p-3 mb-6 border border-gray-300 rounded shadow-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p className="text-center text-xl text-gray-500">
            {" "}
            🪪Loading users...
          </p>
        ) : filteredUsers.length === 0 ? (
          <p className="text-center text-gray-600">No users found.</p>
        ) : (
          <table className="w-full table-auto border border-gray-300 shadow-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3 border-b">Name</th>
                <th className="p-3 border-b">Lastname</th>
                <th className="p-3 border-b">Position</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="p-3 border-b">{user.name}</td>
                  <td className="p-3 border-b">{user.lastname}</td>
                  <td className="p-3 border-b capitalize">{user.position}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default User;
