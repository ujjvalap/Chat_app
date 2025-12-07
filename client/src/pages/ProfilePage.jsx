
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { Camera, Mail, User } from "lucide-react";

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const [selectedImg, setSelectedImg] = useState(null);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  return (
    <div className="h-screen pt-16 flex items-center justify-center">
      <div className="w-full max-w-lg bg-base-300 rounded-xl p-6 space-y-6 shadow-lg">
        <div className="text-center">
          <h1 className="text-xl font-semibold">Profile</h1>
          <p className="text-sm text-zinc-400">Your profile information</p>
        </div>

        {/* Avatar Upload */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative">
            <img
              src={selectedImg || authUser.profilePic || "/avatar.png"}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
            />
            <label
              htmlFor="avatar-upload"
              className={`
                absolute bottom-0 right-0 bg-base-content p-2 rounded-full cursor-pointer transition-all
                ${isUpdatingProfile ? "animate-pulse pointer-events-none" : "hover:scale-105"}
              `}
            >
              <Camera className="w-4 h-4 text-base-200" />
              <input
                type="file"
                id="avatar-upload"
                className="hidden"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={isUpdatingProfile}
              />
            </label>
          </div>
          <p className="text-xs text-zinc-400">
            {isUpdatingProfile ? "Uploading..." : "Click the camera icon to update your photo"}
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <div className="text-xs text-zinc-400 flex items-center gap-2">
              <User className="w-4 h-4" />
              Full Name
            </div>
            <p className="px-4 py-2 bg-base-200 rounded-lg border text-sm">{authUser?.fullName}</p>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-zinc-400 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Email Address
            </div>
            <p className="px-4 py-2 bg-base-200 rounded-lg border text-sm">{authUser?.email}</p>
          </div>
        </div>

        <div className="bg-base-200 rounded-lg p-4">
          <h2 className="text-sm font-medium mb-3">Account Information</h2>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span>Account Status</span>
              <span className="text-green-500">Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfilePage;
