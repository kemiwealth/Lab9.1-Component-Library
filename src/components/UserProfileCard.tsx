import Button from "./Button";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl?: string;
}

export interface UserProfileCardProps {
  user: User;
  showEmail?: boolean;
  showRole?: boolean;
  onEdit?: (userId: string) => void;
  children?: React.ReactNode;
}

function UserProfileCard({
  user,
  showEmail = true,
  showRole = true,
  onEdit,
  children,
}: UserProfileCardProps) {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 max-w-sm mx-auto text-gray-800 border border-gray-100">
      <div className="flex items-center mb-4">
        <img
          src={user.avatarUrl}
          alt="user-avatar"
          width="100"
          className="rounded-full border-2 border-blue-200 mr-4"
        />

        <div className="flex flex-col justify-center">
          <div className="text-lg font-semibold">{user.name}</div>
          {showEmail && (
            <div className="text-sm text-gray-500">{user.email}</div>
          )}
          {showRole && (
            <div className="text-sm text-blue-600 font-medium">
              {user.role}
            </div>
          )}
        </div>
      </div>

      {onEdit && (
        <div className="mb-4">
          <Button
            text="Edit Profile"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md"
            onClick={() => onEdit(user.id)}
          />
        </div>
      )}

      <div className="text-sm text-gray-600">{children}</div>
    </div>
  );
}

export default UserProfileCard;