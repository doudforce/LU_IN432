import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER",
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function signup(e) {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/users/signup",
        formData
      );

      if (response.status === 201 || response.status === 200) {
        setMessage("Signup successful");
      } else {
        setMessage(response.statusText);
      }
    } catch (err) {
      setMessage("Could not signup: " + err.message);
    }
  }

  return (
   <div className="App">
      <header className="App-header">
        <h1> Sign up </h1>    
      <form onSubmit={signup}>
        Name:{" "}
        <input
          type="text"
          name="name"
          onChange={handleChange}
          required
        />
        <br />

        Email:{" "}
        <input
          type="text"
          name="email"
          onChange={handleChange}
          required
        />
        <br />

        Password:{" "}
        <input
          type="password"
          name="password"
          onChange={handleChange}
          required
        />
        <br />

        <input type="submit" value="Signup" />
      </form>

      <p>{message}</p>
    </header>
    </div>
  );
}
