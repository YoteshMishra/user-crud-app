import { useState, useEffect } from "react";
import { createUser, updateUser } from "../api/userApi";
import { userFormConfig } from "../config/userFormConfig";

const emptyUser = { firstName: "", lastName: "", phone: "", email: "" };

function UserForm({ selectedUser, refreshUsers, clearSelection }) {
  const [formData, setFormData] = useState(emptyUser);

  useEffect(() => {
    if (selectedUser) setFormData(selectedUser);
  }, [selectedUser]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    for (let field of userFormConfig) {
      if (field.required && !formData[field.name]) {
        alert(`${field.label} is required`);
        return;
      }
    }

    selectedUser
      ? await updateUser(selectedUser.id, formData)
      : await createUser(formData);

    setFormData(emptyUser);
    clearSelection();
    refreshUsers();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        {userFormConfig.map((field) => (
          <div className="col-md-6 mb-3" key={field.name}>
            <input
              type="text"
              name={field.name}
              placeholder={field.label}
              value={formData[field.name]}
              onChange={handleChange}
              className="form-control"
            />
          </div>
        ))}
      </div>

      <div className="d-flex gap-2">
        <button className="btn btn-primary w-100">
          {selectedUser ? "Update User" : "Save User"}
        </button>

        {selectedUser && (
          <button
            type="button"
            className="btn btn-secondary w-100"
            onClick={() => {
              setFormData(emptyUser);
              clearSelection();
            }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default UserForm;
