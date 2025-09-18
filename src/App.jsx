import { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import EditUserModal from "./components/EditUserModal";
import ConfirmDialog from "./components/ConfirmDialog";

export default function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUserId, setDeletingUserId] = useState(null);

  // Add new user
  const addUser = (user) => {
    setUsers([...users, { ...user, id: Date.now() }]);
  };

  // Update existing user
  const updateUser = (updatedUser) => {
    setUsers(
      users.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
  };

  // Delete user
  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
    setDeletingUserId(null); // close dialog
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4 text-center">User Management</h1>

      {/* Add User Form */}
      <UserForm addUser={addUser} />

      {/* User List */}
      <UserList
        users={users}
        onEdit={(user) => setEditingUser(user)}
        onDelete={(id) => setDeletingUserId(id)}
      />

      {/* Edit Modal */}
      {editingUser && (
        <EditUserModal
          user={editingUser}
          onUpdate={updateUser}
          onClose={() => setEditingUser(null)}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {deletingUserId && (
        <ConfirmDialog
          message="Are you sure you want to delete this user?"
          onConfirm={() => deleteUser(deletingUserId)}
          onCancel={() => setDeletingUserId(null)}
        />
      )}
    </div>
  );
}
