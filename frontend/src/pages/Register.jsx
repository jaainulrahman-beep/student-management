import { useState } from "react";
import { registerStudent } from "../service/StudentApi";
import { connectSocket } from "../service/socket";

const initialForm = {
  name: "",
  email: "",
  department: "",
  age: "",
  password: "",
};

function Register() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    setForm((currentForm) => ({
      ...currentForm,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await registerStudent({
        ...form,
        age: Number(form.age),
      });
      localStorage.setItem("token", response.token);
      connectSocket(response.token);
      setForm(initialForm);
      alert("Registration successful");
    } catch (error) {
      alert(error.response?.data?.message || "Student registration failed");
    }
  };

  return (
    <main>
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />
        <input
          name="age"
          type="number"
          placeholder="Age"
          min="18"
          max="50"
          value={form.age}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>
    </main>
  );
}

export default Register;
