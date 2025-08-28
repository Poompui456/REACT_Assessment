// UserForm.jsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const API_URL = "https://67eca027aa794fb3222e43e2.mockapi.io/members";

const UserForm = ({ isEdit }) => {
  const [form, setForm] = useState({
    name: "",
    lastname: "lastname",
    position: "position",
  });

  const navigate = useNavigate();
  const { userId } = useParams();

  useEffect(() => {
    if (isEdit && userId) {
      axios.get(`${API_URL}/${userId}`).then((res) =>
        setForm({
          name: res.data.name,
          lastname: res.data.lastname,
          position: res.data.position,
        })
      );
    }
  }, [isEdit, userId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(`${API_URL}/${userId}`, form);
        alert("User updated!");
      } else {
        await axios.post(API_URL, form);
        alert("User created!");
      }
      navigate("/admin");
    } catch (err) {
      console.error(err);
      alert("Error saving user.");
    }
  };
  return (
    <div className="max-w-xl mx-auto mt-10 p-8 bg-white rounded-xl shadow-xl">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {isEdit ? "Edit User" : "Create User"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
        >
          {isEdit ? "Update" : "Create"}
        </button>
      </form>
    </div>
  );
};

export default UserForm;
