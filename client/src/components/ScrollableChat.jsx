import ScrollableFeed from "react-scrollable-feed";
import { Tooltip } from 'react-tooltip';
import {
  isLastMessage,
  isSameSender,
  isSameSenderMargin,
  isSameUser,
} from "../config/ChatLogics";
import { ChatState } from "../context/ChatProvider";

const ScrollableChat = ({ messages }) => {
  const { user } = ChatState();

  return (
    <ScrollableFeed>
      {messages &&
        messages.map((m, i) => (
          <div className="flex" key={m._id}>
            {(isSameSender(messages, m, i, user._id) ||
              isLastMessage(messages, i, user._id)) && (
                <>
                  <img
                    className="mt-1.5 mr-1 w-8 h-8 rounded-full cursor-pointer"
                    src={m.sender.pic}
                    alt={m.sender.name}
                    data-tooltip-id={`tooltip-${m._id}`}
                    data-tooltip-content={m.sender.name}
                  />
                  <Tooltip id={`tooltip-${m._id}`} />
                </>
              )}
            <span
              className={`rounded-2xl px-4 py-1 max-w-[75%] ${m.sender._id === user._id
                ? "bg-blue-100 ml-auto"
                : "bg-green-100"
                }`}
              style={{
                marginLeft: isSameSenderMargin(messages, m, i, user._id),
                marginTop: isSameUser(messages, m, i, user._id) ? "3px" : "10px",
              }}
            >
              {m.content}
            </span>
          </div>
        ))}
    </ScrollableFeed>
  );
};

export default ScrollableChat;