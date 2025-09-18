import { useState } from "react";

const UserForm = ({ addUser }) => {
  const [form, setForm] = useState({ name: "", email: "", role: "" });
  const [error, setError] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let formErrors = {};

    if (!form.name) formErrors.name = "Name Required";

    if (!form.email) {
        formErrors.email = "Email Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        formErrors.email = "Invalid Email Format";
    }

    setError(formErrors);

    if (Object.keys(formErrors).length === 0) {
      addUser(form);
      setForm({ name: "", email: "", role: "" }); // reset form
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mb-4">
      {/* Name Field */}
      <div>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-lg"
        />
        {error.name && <p className="text-red-500 text-sm">{error.name}</p>}
      </div>

      {/* Email Field */}
      <div>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-lg"
        />
        {error.email && <p className="text-red-500 text-sm">{error.email}</p>}
      </div>

      <div>
        <input
          type="text"
          name="role"
          placeholder="Role"
          value={form.role}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded-lg"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 w-full"
      >
        Add
      </button>
    </form>
  );
};

export default UserForm;
