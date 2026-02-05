// src/api/userApi.js

// Uses hosted API if available, otherwise falls back to local JSON server
const BASE_URL =
  import.meta.env.VITE_API_URL ||
  "https://user-crud-app-f8pa.onrender.com/users";

// --------------------
// Get all users
// --------------------
export const getUsers = async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }
  return res.json();
};

// --------------------
// Create user
// --------------------
export const createUser = async (user) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!res.ok) {
    throw new Error("Failed to create user");
  }
  return res.json();
};

// --------------------
// Update user
// --------------------
export const updateUser = async (id, user) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!res.ok) {
    throw new Error("Failed to update user");
  }
  return res.json();
};

// --------------------
// Delete user
// --------------------
export const deleteUser = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete user");
  }

  return true;
};
