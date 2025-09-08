import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import Login from "../components/Authentication/Login";
import Signup from "../components/Authentication/Signup";

function Homepage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("userInfo"));
    if (user) navigate("/chats");
  }, [navigate]);

  return (
    <div className="max-w-xl mx-auto p-4">
      <div className="flex justify-center p-6 bg-white w-full my-10 rounded-lg border border-gray-200 shadow-sm">
        <h1 className="text-4xl font-bold font-sans text-gray-800">
          QuickChat
        </h1>
      </div>
      <div className="bg-white w-full p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex mb-6 rounded-lg bg-gray-100 p-1">
          <button
            className={`flex-1 py-3 px-4 rounded-md font-medium transition-colors ${activeTab === "login"
              ? "bg-white text-blue-600 shadow-sm"
              : "text-gray-700 hover:bg-white hover:text-blue-600"
              }`}
            onClick={() => setActiveTab("login")}
          >
            Login
          </button>
          <button
            className={`flex-1 py-3 px-4 rounded-md font-medium transition-colors ${activeTab === "signup"
              ? "bg-white text-blue-600 shadow-sm"
              : "text-gray-700 hover:bg-white hover:text-blue-600"
              }`}
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </button>
        </div>
        <div>
          {activeTab === "login" && <Login />}
          {activeTab === "signup" && <Signup />}
        </div>
      </div>
    </div>
  );
}

export default Homepage;