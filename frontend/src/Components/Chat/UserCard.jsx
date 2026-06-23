import React, { useContext } from "react";
import MessageContext from "../../Contexts/MessageContext/MessageContext";

const UserCard = ({ user }) => {
  const { setSelectedUser, onlineUsers } = useContext(MessageContext);
  const isOnline = onlineUsers.includes(user._id);

  let status = "Offline";

  if (isOnline) {
    status = "Online";
  } else if (otherUser?.lastSeen) {
    status = `Last seen ${new Date(otherUser.lastSeen).toLocaleString()}`;
  }

  return (
    <div
      onClick={() => setSelectedUser(user)}
      className="mb-2 cursor-pointer rounded-xl p-3 transition hover:bg-gray-100"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 font-semibold text-white">
          {user.username?.charAt(0)?.toUpperCase()}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-2 truncate font-medium text-gray-800">
            {user.username}

            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isOnline ? "bg-green-500" : "bg-gray-400"
              }`}
            ></span>
          </h3>

          <p className="truncate text-sm text-gray-500">{status}</p>

          <p className="truncate text-sm text-gray-500">
            Click to start chatting
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
