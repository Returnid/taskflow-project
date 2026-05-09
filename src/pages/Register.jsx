import { useState } from "react";
import API from "../services/api";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = () => {
    const newUser = {
      username,
      password,
    };

    API.post("/users", newUser)
      .then(() => {
        alert("User registered!");

        setUsername("");
        setPassword("");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="card p-4">
      <h1 className="mb-4">Register</h1>

      <input
        className="form-control mb-3"
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        className="form-control mb-3"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn btn-success" onClick={registerUser}>
        Register
      </button>
    </div>
  );
}

export default Register;