// src/components/Register.jsx
// src/components/Register.jsx
import { useState } from "react";
import { api } from "../utils/api";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/register", form);
      alert("تم التسجيل بنجاح!");

      // روّحي على صفحة اللوجين بعد النجاح
      window.location.href = "/login";

    } catch (err) {
      alert("في خطأ: " + err.response.data.message);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="username"
          placeholder="Name"
          className="form-control mb-2"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-2"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="form-control mb-3"
          onChange={handleChange}
        />

        <button className="btn btn-primary">Create Account</button>
      </form>
    </div>
  );
}

export default Register;
