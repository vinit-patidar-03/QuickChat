import { Plus } from "lucide-react";
import axios from "axios";
import { useEffect, useState } from "react";
import { getSender } from "../config/ChatLogics";
import ChatLoading from "./ChatLoading";
import GroupChatModal from "./miscellaneous/GroupChatModal";
import { ChatState } from "../context/ChatProvider";

const MyChats = ({ fetchAgain }) => {
  const [loggedUser, setLoggedUser] = useState();

  const { selectedChat, setSelectedChat, user, chats, setChats } = ChatState();

  const fetchChats = async () => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const { data } = await axios.get("http://localhost:5000/api/chat", config);
      setChats(data);
    } catch (error) {
      // You'll need to implement your own toast notification
      console.error("Failed to Load the chats", error);
    }
  };

  useEffect(() => {
    setLoggedUser(JSON.parse(localStorage.getItem("userInfo")));
    fetchChats();
    // eslint-disable-next-line
  }, [fetchAgain]);

  return (
    <div
      className={`flex flex-col items-center p-3 bg-white rounded-lg border border-gray-200 ${selectedChat ? "hidden" : "flex"
        } md:flex w-full md:w-31%`}
    >
      <div className="flex justify-between items-center w-full pb-3 px-3 text-2xl md:text-3xl font-sans">
        <span>My Chats</span>
        <GroupChatModal>
          <button className="flex items-center bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm md:text-xs lg:text-sm transition-colors">
            New Group Chat
            <Plus className="ml-1 h-4 w-4" />
          </button>
        </GroupChatModal>
      </div>
      <div className="flex flex-col p-3 bg-gray-100 w-full h-full rounded-lg overflow-y-hidden">
        {chats ? (
          <div className="overflow-y-auto space-y-2">
            {chats.map((chat) => (
              <div
                onClick={() => setSelectedChat(chat)}
                className={`cursor-pointer px-3 py-2 rounded-lg ${selectedChat === chat
                  ? "bg-teal-500 text-white"
                  : "bg-gray-200 text-black"
                  }`}
                key={chat._id}
              >
                <div className="font-medium">
                  {!chat.isGroupChat
                    ? getSender(loggedUser, chat.users)
                    : chat.chatName}
                </div>
                {chat.latestMessage && (
                  <div className="text-xs mt-1">
                    <span className="font-semibold">
                      {chat.latestMessage.sender.name} :
                    </span>
                    {chat.latestMessage.content.length > 50
                      ? chat.latestMessage.content.substring(0, 51) + "..."
                      : chat.latestMessage.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <ChatLoading />
        )}
      </div>
    </div>
  );
};

export default MyChats;