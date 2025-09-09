import React, { useState } from "react";

// Hardcoded accounts
const hodAccount = { email: "hod@college.com", password: "hod123", role: "hod" };
const teacherAccount = { email: "teacher@college.com", password: "teacher123", role: "teacher" };

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Signup (student only)
  const handleSignup = () => {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    students.push({ name, email, password, role: "student" });
    localStorage.setItem("students", JSON.stringify(students));
    alert("Student registered successfully!");
    setIsLogin(true); // switch to login
  };

  // Login (check all roles)
  const handleLogin = () => {
    // HOD
    if (email === hodAccount.email && password === hodAccount.password) {
      alert("Welcome HOD!");
      return;
    }
    // Teacher
    if (email === teacherAccount.email && password === teacherAccount.password) {
      alert("Welcome Teacher!");
      return;
    }
    // Student
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let student = students.find(
      (s) => s.email === email && s.password === password
    );
    if (student) {
      alert("Welcome Student " + student.name);
      return;
    }
    alert("Invalid credentials!");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-2xl shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">
          {isLogin ? "Login" : "Student Signup"}
        </h2>

        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded mb-2"
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 border rounded mb-2"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 border rounded mb-4"
        />

        {isLogin ? (
          <button
            onClick={handleLogin}
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            Login
          </button>
        ) : (
          <button
            onClick={handleSignup}
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
          >
            Signup
          </button>
        )}

        <p className="mt-4 text-center">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-500 cursor-pointer"
          >
            {isLogin ? "Signup" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
