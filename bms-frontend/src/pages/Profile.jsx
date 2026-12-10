import { useState } from "react";
import ProfileForm from "../components/user/ProfileForm";
import ProfileSummary from "../components/user/ProfileSummary";
import { demoUser } from "../utils/userData";

const Profile = () => {
  const [user, setUser] = useState(demoUser);
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUser((currentUser) => ({ ...currentUser, [name]: value }));
    setIsSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSaved(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-screen-xl px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My profile</h1>
          <p className="mt-2 text-gray-500">Manage your personal information and preferences.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
          <ProfileSummary user={user} />
          <ProfileForm
            user={user}
            onChange={handleChange}
            onSubmit={handleSubmit}
            isSaved={isSaved}
          />
        </div>
      </div>
    </div>
  );
};

export default Profile;
