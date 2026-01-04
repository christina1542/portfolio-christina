import React, { useState } from "react";
import { users as usersData } from "./users";
import SingleUserComponent from "./SingleUserComponent";

const AllUsersComponent = () => {
  const [users, setUsers] = useState([]);

  // Add all users
  const addAllUsers = () => {
    setUsers(usersData);
  };

  // Delete all users
  const deleteAllUsers = () => {
    setUsers([]);
  };

  // Delete single user
  const deleteUser = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);
  };

  return (
    <div>
      <h2>User Management</h2>

      {/* Toggle Button */}
      {users.length === 0 ? (
        <button onClick={addAllUsers}>Add All Users</button>
      ) : (
        <button onClick={deleteAllUsers}>Delete All Users</button>
      )}

      {/* Conditional Rendering of Table */}
      {users.length > 0 && (
        <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <SingleUserComponent
                key={user.id}
                user={user}
                deleteUser={deleteUser}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AllUsersComponent;
