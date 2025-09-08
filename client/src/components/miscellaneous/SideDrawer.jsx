import React, { useState } from "react";
import { Search, Bell, ChevronDown, User, LogOut, X, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ChatLoading from "../ChatLoading";
import ProfileModal from "./ProfileModal";
import NotificationBadge from "react-notification-badge";
import { Effect } from "react-notification-badge";
import { getSender } from "../../config/ChatLogics";
import UserListItem from "../userAvatar/UserListItem";
import { ChatState } from "../../context/ChatProvider";

function SideDrawer() {
  const [search, setSearch] = useState("");
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("info");
  const [toastTitle, setToastTitle] = useState("");

  const {
    setSelectedChat,
    user,
    notification,
    setNotification,
    chats,
    setChats,
  } = ChatState();

  const navigate = useNavigate();

  // Custom toast function
  const toast = ({ title, description, status, duration = 5000 }) => {
    setToastTitle(title);
    setToastMessage(description);
    setToastType(status);
    setShowToast(true);
    if (duration > 0) {
      setTimeout(() => setShowToast(false), duration);
    }
  };

  const logoutHandler = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
  };

  const handleSearch = async () => {
    if (!search) {
      toast({
        title: "Please Enter something in search",
        status: "warning",
        duration: 5000,
        isClosable: true,
        position: "top-left",
      });
      return;
    }

    try {
      setLoading(true);

      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const { data } = await axios.get(`http://localhost:5000/api/user?search=${search}`, config);

      setLoading(false);
      setSearchResult(data);
    } catch (err) {
      toast({
        title: "Error Occured!",
        description: "Failed to Load the Search Results",
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom-left",
      });
      console.error(err)
    }
  };

  const accessChat = async (userId) => {
    console.log(userId);

    try {
      setLoadingChat(true);
      const config = {
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.post(`http://localhost:5000/api/chat`, { userId }, config);

      if (!chats.find((c) => c._id === data._id)) setChats([data, ...chats]);
      setSelectedChat(data);
      setLoadingChat(false);
      setIsDrawerOpen(false);
    } catch (error) {
      toast({
        title: "Error fetching the chat",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "bottom-left",
      });
    }
  };

  return (
    <>
      {/* Toast Notification */}
      {showToast && (
        <div className={`fixed ${toastType === 'warning' ? 'top-4 left-4' : 'bottom-4 left-4'
          } z-50 p-4 rounded-lg shadow-lg ${toastType === 'error' ? 'bg-red-500' :
            toastType === 'warning' ? 'bg-yellow-500' :
              toastType === 'success' ? 'bg-green-500' : 'bg-blue-500'
          } text-white max-w-sm`}>
          <div className="flex justify-between items-start">
            <div>
              {toastTitle && <p className="font-semibold text-sm">{toastTitle}</p>}
              {toastMessage && <p className="text-sm">{toastMessage}</p>}
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="ml-2 text-white hover:text-gray-200"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Header Bar */}
      <div className="flex justify-between items-center bg-white w-full px-3 py-2 border-b-4">
        {/* Search Button with Tooltip */}
        <div className="relative group">
          <button
            className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={() => setIsDrawerOpen(true)}
          >
            <Search size={20} />
            <span className="hidden md:block">Search User</span>
          </button>
          <div className="absolute bottom-full left-0 mb-2 px-2 py-1 text-xs text-white bg-gray-800 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Search Users to chat
            <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
          </div>
        </div>

        {/* App Title */}
        <h1 className="text-2xl" style={{ fontFamily: 'Work Sans' }}>
          QuickChat
        </h1>

        {/* Right Side Menu */}
        <div className="flex items-center">
          {/* Notifications */}
          <div className="relative">
            <button
              className="relative p-1"
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
            >
              <NotificationBadge
                count={notification.length}
                effect={Effect.SCALE}
              />
              <Bell size={24} className="m-1" />
            </button>

            {/* Notification Dropdown */}
            {isNotificationOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50 pl-2">
                {!notification.length ? (
                  <div className="py-2 px-3 text-gray-500">No New Messages</div>
                ) : (
                  notification.map((notif) => (
                    <button
                      key={notif._id}
                      className="w-full text-left p-2 hover:bg-gray-50 block"
                      onClick={() => {
                        setSelectedChat(notif.chat);
                        setNotification(notification.filter((n) => n !== notif));
                        setIsNotificationOpen(false);
                      }}
                    >
                      {notif.chat.isGroupChat
                        ? `New Message in ${notif.chat.chatName}`
                        : `New Message from ${getSender(user, notif.chat.users)}`}
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Profile Menu */}
          <div className="relative ml-2">
            <button
              className="flex items-center bg-white p-2 rounded-lg"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <img
                className="w-8 h-8 rounded-full object-cover cursor-pointer"
                src={user.pic}
                alt={user.name}
              />
              <ChevronDown size={16} className="ml-1" />
            </button>

            {/* Profile Dropdown */}
            {isProfileOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <ProfileModal user={user}>
                  <button className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center space-x-2">
                    <User size={16} />
                    <span>My Profile</span>
                  </button>
                </ProfileModal>
                <hr className="my-1" />
                <button
                  onClick={() => {
                    logoutHandler();
                    setIsProfileOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center space-x-2"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Drawer */}
      {isDrawerOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40">
          <div className="fixed left-0 top-0 h-full w-80 bg-white shadow-xl z-50">
            {/* Drawer Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-lg font-semibold">Search Users</h2>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="p-4">
              {/* Search Input */}
              <div className="flex pb-2">
                <input
                  type="text"
                  placeholder="Search by name or email"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mr-2"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button
                  onClick={handleSearch}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Go
                </button>
              </div>

              {/* Search Results */}
              {loading ? (
                <ChatLoading />
              ) : (
                searchResult?.map((user) => (
                  <UserListItem
                    key={user._id}
                    user={user}
                    handleFunction={() => accessChat(user._id)}
                  />
                ))
              )}

              {/* Loading Chat Spinner */}
              {loadingChat && (
                <div className="flex ml-auto">
                  <Loader2 className="animate-spin h-6 w-6" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Click outside handlers */}
      {isNotificationOpen && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setIsNotificationOpen(false)}
        />
      )}
      {isProfileOpen && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setIsProfileOpen(false)}
        />
      )}
    </>
  );
}

export default SideDrawer;