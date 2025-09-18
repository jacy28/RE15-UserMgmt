const UserList = ({ users, onEdit, onDelete }) => {
  return (
    <div className="space-y-3">
      {users.length === 0 && (
        <p className="text-center text-gray-500">No users available.</p>
      )}

      {users.map((user) => (
        <div
          key={user.id}
          className="flex justify-between items-center bg-gray-100 p-3 rounded-lg shadow"
        >
          {/* User Info */}
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-gray-600">{user.email}</p>
            {user.role && <p className="text-xs text-gray-500">Role: {user.role}</p>}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => onEdit(user)}
              className="bg-yellow-400 px-3 py-1 rounded-lg text-white hover:bg-yellow-500"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(user.id)}
              className="bg-red-500 px-3 py-1 rounded-lg text-white hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
