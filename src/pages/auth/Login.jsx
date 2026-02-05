import { useState } from "react";
import api from "../../api/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    const res = await api.post("/auth/login", { email, password });
    localStorage.setItem("cric_token", res.data.token);
    window.location.href = "/";
  };

  return (
    <div className="h-screen flex items-center justify-center bg-slate-100">
      <div className="bg-white w-96 p-8 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-6 text-center">Login</h2>

        <input
          className="border p-3 w-full mb-3 rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-3 w-full mb-5 rounded"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={submit}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg shadow"
        >
          Login
        </button>
      </div>
    </div>
  );
}
