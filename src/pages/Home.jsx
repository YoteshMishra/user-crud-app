import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/userApi";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (id) => {
    await deleteUser(id);
    setUsers((prev) => prev.filter((user) => user.id !== id)); // ⚡ instant update
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-10">
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h4 className="mb-3 fw-semibold border-bottom pb-2">
                {selectedUser ? "Edit User" : "Add User"}
              </h4>

              <UserForm
                selectedUser={selectedUser}
                refreshUsers={loadUsers}
                clearSelection={() => setSelectedUser(null)}
              />
            </div>
          </div>

          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="mb-3" fw-semibold border-bottom pb-2>User List</h4>

              <UserList
                users={users}
                onEdit={setSelectedUser}
                onDelete={handleDelete}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
