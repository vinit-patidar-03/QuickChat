import { ChatState } from "../../context/ChatProvider";

const UserListItem = ({ handleFunction }) => {
  const { user } = ChatState();

  return (
    <div
      onClick={handleFunction}
      className="flex items-center w-full px-3 py-2 mb-2 text-black bg-gray-200 rounded-lg cursor-pointer hover:bg-teal-500 hover:text-white transition-colors"
    >
      <img
        className="w-8 h-8 mr-2 rounded-full cursor-pointer"
        src={user.pic}
        alt={user.name}
      />
      <div>
        <div className="font-medium">{user.name}</div>
        <div className="text-xs">
          <span className="font-bold">Email : </span>
          {user.email}
        </div>
      </div>
    </div>
  );
};

export default UserListItem;