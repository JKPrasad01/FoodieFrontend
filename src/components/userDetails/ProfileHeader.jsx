import { FiEdit, FiX, FiCheck, FiMail } from "react-icons/fi";
import { useState } from "react";

export default function ProfileHeader({ user, isEditing, setIsEditing, onUpdate }) {
  const [form, setForm] = useState(user);

  const save = () => {
    onUpdate(form);
    setIsEditing(false);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        {isEditing ? (
          <input
            name="userName"
            value={form.username}
            onChange={(e)=>setForm({...form,userName:e.target.value})}
            className="bg-indigo-50 rounded px-4 py-2"
          />
        ) : (
          user.userName
        )}
      </h2>

      {isEditing ? (
        <input
          name="userEmail"
          value={form.userEmail}
          onChange={(e)=>setForm({...form,userEmail:e.target.value})}
          className="mt-2 bg-indigo-50 rounded px-4 py-2"
        />
      ) : (
        <p className="mt-2 text-gray-600 flex items-center">
          <FiMail className="mr-2" /> {user.userEmail}
        </p>
      )}

      {!isEditing ? (
        <button
          onClick={() => setIsEditing(true)}
          className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          <FiEdit /> Edit Profile
        </button>
      ) : (
        <div className="space-x-3 mt-4">
          <button onClick={() => setIsEditing(false)} className="bg-gray-200 px-4 py-2 rounded">
            <FiX /> Cancel
          </button>
          <button onClick={save} className="bg-green-600 text-white px-4 py-2 rounded">
            <FiCheck /> Save
          </button>
        </div>
      )}
    </div>
  );
}
