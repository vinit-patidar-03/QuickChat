import { X } from "lucide-react";

const UserBadgeItem = ({ user, handleFunction, admin }) => {
  return (
    <div
      className="inline-flex items-center px-2 py-1 rounded-lg m-1 mb-2 bg-purple-500 text-white text-xs font-medium cursor-pointer hover:bg-purple-600 transition-colors"
      onClick={handleFunction}
    >
      <span>
        {user.name}
        {admin === user._id && <span className="ml-1">(Admin)</span>}
      </span>
      <X className="ml-1 h-3 w-3" />
    </div>
  );
};

export default UserBadgeItem;