import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [hours, setHours] = useState("");

  // Fetch users
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add user
  const addUser = async () => {
    if (!name || !hours) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/users", {
        name,
        hours
      });

      setName("");
      setHours("");
      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  // Delete user
  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>📊 Productivity Tracker</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />

      <input
        type="number"
        placeholder="Study Hours"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />

      <br />

      <button onClick={addUser} style={{ marginTop: "10px" }}>
        Add User
      </button>

      <h2>User List</h2>

      {users.length === 0 ? (
        <p>No users yet</p>
      ) : (
        users.map((user) => (
          <div key={user._id} style={{ margin: "10px" }}>
            <b>{user.name}</b> - {user.hours} hrs - {user.productivity}
            <button
              onClick={() => deleteUser(user._id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;