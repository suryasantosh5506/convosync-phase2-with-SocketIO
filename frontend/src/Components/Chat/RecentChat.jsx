import React, { useContext } from "react";
import MessageContext from "../../Contexts/MessageContext/MessageContext";

const RecentChat = ({ conversation }) => {
  const otherUser = conversation.participants[0];
  const { setSelectedUser, onlineUsers } = useContext(MessageContext);
  const isOnline = onlineUsers.includes(conversation.participants[0]._id);

  let status = "Offline";

  if (isOnline) {
    status = "Online";
  } else if (otherUser?.lastSeen) {
    status = `Last seen ${new Date(otherUser.lastSeen).toLocaleString()}`;
  }

  return (
    <div
      onClick={() => setSelectedUser(otherUser)}
      className="mb-2 cursor-pointer rounded-xl p-3 transition hover:bg-gray-100"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
          {otherUser?.username?.charAt(0)?.toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="flex items-center justify-between font-medium text-gray-800">
            <div className="flex items-center gap-2 truncate">
              {otherUser?.username}

              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  isOnline ? "bg-green-500" : "bg-gray-400"
                }`}
              ></span>
            </div>

            {conversation.unreadCount > 0 && (
              <span className="ml-2 rounded-full bg-red-500 px-2 py-0.5 text-xs text-white">
                {conversation.unreadCount}
              </span>
            )}
          </h3>

          <p className="truncate text-sm text-gray-500">{status}</p>

          <p className="truncate text-sm text-gray-500">
            {conversation.lastMessage?.text.substring(0, 10) ||
              "Start chatting"}

            {conversation.lastMessage && (
              <span className="ml-2">
                {new Date(
                  conversation.lastMessage.createdAt,
                ).toLocaleDateString()}
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecentChat;
