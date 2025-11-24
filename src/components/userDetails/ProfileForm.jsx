export default function ProfileForm({ user, isEditing, onUpdate }) {
  return (
    <div className="space-y-4 bg-gray-50 p-6 rounded-xl">
      <p><strong>Contact:</strong> {user.contactNumber || "Not provided"}</p>
      <p><strong>Address:</strong> {user.address || "Not provided"}</p>
      <p><strong>Bio:</strong> {user.bio || "No bio provided"}</p>
    </div>
  );
}
