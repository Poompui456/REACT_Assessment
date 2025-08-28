import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    lastname: "",
    position: "",
  });

  const [newUser, setNewUser] = useState({
    name: "",
    lastname: "",
    position: "",
  });

  // fetch users ออกมาเป็น function ใช้ซ้ำได้
  const fetchUsers = async () => {
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setUsers(users.filter((user) => user.id !== id));
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setEditForm({
      name: user.name,
      lastname: user.lastname,
      position: user.position,
    });
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditSave = async (id) => {
    try {
      await axios.put(`${API_URL}/${id}`, editForm);
      await fetchUsers(); // refresh data
      setEditId(null);
    } catch (error) {
      console.error("Failed to update user:", error);
    }
  };

  const handleCancel = () => {
    setEditId(null);
    setEditForm({ name: "", lastname: "", position: "" });
  };

  const handleNewUserChange = (e) => {
    setNewUser({
      ...newUser,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, newUser);
      await fetchUsers();
      setNewUser({ name: "", lastname: "", position: "" });
    } catch (error) {
      console.error("Failed to add user:", error);
    }
  };

  return (
    <div className="p-8 flex flex-col items-center">
      {/* Dashboard title */}
      <div className="w-full max-w-9/12 mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </div>

      {/* Add User Form */}
      <div className="w-full max-w-9/12 mb-6">
        <form
          onSubmit={handleAddUser}
          className="flex gap-4 bg-gray-50 p-4 rounded-lg border"
        >
          <input
            type="text"
            name="name"
            value={newUser.name}
            onChange={handleNewUserChange}
            placeholder="First Name"
            className="border px-2 py-1 rounded w-1/4"
            required
          />
          <input
            type="text"
            name="lastname"
            value={newUser.lastname}
            onChange={handleNewUserChange}
            placeholder="Last Name"
            className="border px-2 py-1 rounded w-1/4"
            required
          />
          <input
            type="text"
            name="position"
            value={newUser.position}
            onChange={handleNewUserChange}
            placeholder="Position"
            className="border px-2 py-1 rounded w-1/4"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            Add New User
          </button>
        </form>
      </div>

      {/* User Table */}
      <div className="w-full max-w-9/12">
        {users.length === 0 ? (
          <p className="text-gray-500">No users found.</p>
        ) : (
          <table className="w-full bg-white border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-left border-b">Name</th>
                <th className="px-4 py-2 text-left border-b">Lastname</th>
                <th className="px-4 py-2 text-left border-b">Position</th>
                <th className="px-4 py-2 text-left border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 border-b">
                    {editId === user.id ? (
                      <input
                        type="text"
                        name="name"
                        value={editForm.name}
                        onChange={handleEditChange}
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      user.name
                    )}
                  </td>
                  <td className="px-4 py-2 border-b">
                    {editId === user.id ? (
                      <input
                        type="text"
                        name="lastname"
                        value={editForm.lastname}
                        onChange={handleEditChange}
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      user.lastname
                    )}
                  </td>
                  <td className="px-4 py-2 border-b">
                    {editId === user.id ? (
                      <input
                        type="text"
                        name="position"
                        value={editForm.position}
                        onChange={handleEditChange}
                        className="border px-2 py-1 rounded w-full"
                      />
                    ) : (
                      user.position
                    )}
                  </td>
                  <td className="px-4 py-2 border-b">
                    {editId === user.id ? (
                      <>
                        <button
                          onClick={() => handleEditSave(user.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded mr-2"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancel}
                          className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEdit(user)}
                          className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(user.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
export default Admin;
