import { useState } from "react";
import AdditionalInfo from "./AdditionalInfo";
import ProfileForm from "./ProfileForm";
import ProfileHeader from "./ProfileHeader";
import ProfileImage from "./profileImage";

export default function UserDetails({ user, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl">
      <div className="flex flex-col md:flex-row gap-8">

        <ProfileImage
          user={user}
          isEditing={isEditing}
          setIsEditing={setIsEditing}
          onUpdate={onUpdate}
        />

        <div className="flex-1">
          <ProfileHeader
            user={user}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            onUpdate={onUpdate}
          />

          <ProfileForm
            user={user}
            isEditing={isEditing}
            onUpdate={onUpdate}
          />

          <AdditionalInfo user={user} />

        </div>

      </div>
    </div>
  );
}
