import { useState, useEffect } from "react";
import { FiUser, FiCamera, FiX } from "react-icons/fi";

export default function ProfileImage({ user, isEditing, onUpdate }) {
  const [preview, setPreview] = useState(user.userProfile);

  useEffect(() => {
    setPreview(user.userProfile);
  }, [user.userProfile]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
    
  };

  const remove = () => {
    setPreview(null);
    onUpdate({ ...user, userProfile: "" });
  };

  return (
    <div className="flex flex-col items-center md:w-1/3">
      <div className="relative">
        <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-indigo-100 shadow-lg">
          {preview ? (
            <img src={preview} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <FiUser className="text-gray-400 text-6xl" />
            </div>
          )}
        </div>

        {isEditing && (
          <>
            <label
              htmlFor="upload"
              className="absolute bottom-4 right-4 bg-indigo-600 text-white p-2 rounded-full cursor-pointer"
            >
              <FiCamera />
              <input
                id="upload"
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleImage}
              />
            </label>

            {preview && (
              <button
                onClick={remove}
                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"
              >
                <FiX />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
