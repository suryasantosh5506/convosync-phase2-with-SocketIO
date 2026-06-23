import React, { useContext, useEffect, useRef } from "react";
import MessageInput from "./../Messages/MessageInput";
import MessageCard from "./../Messages/MessageCard";
import MessageContext from "../../Contexts/MessageContext/MessageContext";
import AuthContext from "../../Contexts/AuthorizationContext/AuthContext";

const ShowMessages = () => {
  const { selectedUser, messages, typing } = useContext(MessageContext);
  const messagesEnd = useRef(null);
  const { user } = useContext(AuthContext);
  // console.log("ShowMessages currentUser:", user);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
            {selectedUser.username?.charAt(0)?.toUpperCase()}
          </div>

          <h2 className="text-lg font-semibold text-gray-800">
            {selectedUser.username}
          </h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-gray-50 p-4">
        {messages.length === 0 ? (
          <p className="text-center text-gray-500">
            No messages yet. Start the conversation.
          </p>
        ) : (
          messages.map((message) => (
            <MessageCard key={message._id} message={message} />
          ))
        )}

        <div ref={messagesEnd}></div>
      </div>

      {typing && (
        <div className="p-2">
          <div className="inline-block rounded-full bg-gray-100 px-3 py-1 text-sm italic text-gray-500">
            Typing...
          </div>
        </div>
      )}

      <MessageInput />
    </div>
  );
};

export default ShowMessages;
