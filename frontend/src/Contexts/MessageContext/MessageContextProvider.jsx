import React, { useState } from "react";
import MessageContext from "./MessageContext";

const MessageContextProvider = ({ children }) => {
  const [conversations, setConversations] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [typing, setTyping] = useState(false);

  return (
    <MessageContext.Provider
      value={{
        conversations,
        setConversations,
        users,
        setUsers,
        selectedUser,
        setSelectedUser,
        messages,
        setMessages,
        text,
        setText,
        onlineUsers,
        setOnlineUsers,
        typing,
        setTyping,
      }}
    >
      {children}
    </MessageContext.Provider>
  );
};

export default MessageContextProvider;
