import React, { useEffect, useState } from "react";

const Dashboard = ({ role, user }) => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    let savedStudents = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(savedStudents);
  }, []);

  if (role === "student") {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">Student Dashboard</h1>
        <p className="mt-2">Welcome, {user?.name}</p>
        <p>Email: {user?.email}</p>
      </div>
    );
  }

  if (role === "teacher") {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">Teacher Dashboard</h1>
        <p className="mt-2">Welcome, Teacher</p>
        <h2 className="mt-4 text-lg font-semibold">All Students</h2>
        <ul className="list-disc ml-6">
          {students.map((s, index) => (
            <li key={index}>
              {s.name} ({s.email})
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (role === "hod") {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">HOD Dashboard</h1>
        <p className="mt-2">Welcome, HOD</p>
        <h2 className="mt-4 text-lg font-semibold">All Students</h2>
        <ul className="list-disc ml-6">
          {students.map((s, index) => (
            <li key={index}>
              {s.name} ({s.email})
            </li>
          ))}
        </ul>
        <h2 className="mt-4 text-lg font-semibold">Teachers</h2>
        <ul className="list-disc ml-6">
          <li>teacher@college.com</li>
        </ul>
      </div>
    );
  }

  return <div>Invalid role</div>;
};

export default Dashboard;
