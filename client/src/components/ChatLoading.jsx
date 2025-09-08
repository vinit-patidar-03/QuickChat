const ChatLoading = () => {
  return (
    <div className="space-y-3">
      {[...Array(12)].map((_, index) => (
        <div
          key={index}
          className="h-[45px] bg-gray-200 rounded animate-pulse"
        ></div>
      ))}
    </div>
  );
};

export default ChatLoading;