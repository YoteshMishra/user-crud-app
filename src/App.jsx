import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import { getUsers, deleteUser } from "./api/userApi";

function App() {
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
    loadUsers();
  };

  return (
    <div className="container mt-4">
      <h3>User CRUD</h3>
      <UserForm selectedUser={selectedUser} refreshUsers={loadUsers} />
      <UserList users={users} onEdit={setSelectedUser} onDelete={handleDelete} />
    </div>
  );
}

export default App;
