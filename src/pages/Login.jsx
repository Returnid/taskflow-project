import { useState } from "react";
import API from "../services/api";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = () => {
    API.get("/users")
      .then((response) => {
        const users = response.data;

        const foundUser = users.find(
          (user) =>
            user.username === username &&
            user.password === password
        );

        if (foundUser) {
          alert("Login successful!");
        } else {
          alert("Invalid username or password");
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="card p-4">
      <h1 className="mb-4">Login</h1>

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

      <button className="btn btn-primary" onClick={loginUser}>
        Login
      </button>
    </div>
  );
}

export default Login;