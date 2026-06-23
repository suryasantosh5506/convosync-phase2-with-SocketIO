import React, { useContext } from "react";
import AuthContext from "../../Contexts/AuthorizationContext/AuthContext";

const MessageCard = ({ message }) => {
  const { user } = useContext(AuthContext);
  const isSender = message.sender === user?._id;
  // console.log("from MessageCard", message);
  // console.log("from MessageCard", user);
  return (
    <div className={`mb-3 flex ${isSender ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs rounded-2xl px-4 py-2 shadow-sm lg:max-w-md ${
          isSender ? "bg-blue-600 text-white" : "bg-white text-gray-800"
        }`}
      >
        <p className="break-words">{message.text}</p>

        <p
          className={`mt-1 text-xs ${
            isSender ? "text-blue-100" : "text-gray-500"
          }`}
        >
          {new Date(message.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>

        {isSender && (
          <span className="ml-2 text-xs">{message.seen ? "✓✓" : "✓"}</span>
        )}
      </div>
    </div>
  );
};

export default MessageCard;
