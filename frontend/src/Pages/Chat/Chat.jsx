import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import AuthContext from "../../Contexts/AuthorizationContext/AuthContext";
import { ShowMsgContext } from "../../Contexts/ShowMessageContext/ShowMsgContextProvider";
import RecentChat from "../../Components/Chat/RecentChat";
import UserCard from "../../Components/Chat/UserCard";
import ChatWindow from "../../Components/Chat/ChatWindow";
import ShowMessages from "../../Components/Chat/ShowMessages";
import MessageContext from "../../Contexts/MessageContext/MessageContext";
import SocketContext from "../../Contexts/SocketContext/SocketContext";
import getMessages from "./getMessages";
import getConversations from "./getConversations";
import getUsers from "./getUsers";

const Chat = () => {
  const {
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
    setOnlineUsers,
    typing,
    setTyping,
  } = useContext(MessageContext);

  const { user, jwtToken } = useContext(AuthContext);
  const { showMsg } = useContext(ShowMsgContext);
  const { socket } = useContext(SocketContext);

  const [search, setSearch] = useState("");
  const [showUsers, setShowUsers] = useState(false);

  // console.log("Chat User:", user);

  useEffect(() => {
    if (jwtToken) {
      getUsers(jwtToken, setUsers, showMsg);
    }
  }, [jwtToken]);

  useEffect(() => {
    if (jwtToken) {
      getConversations(jwtToken, setConversations, showMsg);
      // console.log("Fetching conversations");
    }
  }, [jwtToken, messages]);

  useEffect(() => {
    if (!socket || !user) return;
    socket.emit("addUser", user._id);
    socket.on("onlineUsers", (onlineUsers) => {
      setOnlineUsers(onlineUsers);
    });

    socket.on("newMessage", (message) => {
      if (message.sender === selectedUser?._id) {
        setMessages((prev) => [...prev, message]);
      }
      // Refresh recent chats so the sidebar updates
      // with the latest message even when this chat
      // is not currently open.
      getConversations(jwtToken, setConversations, showMsg);
    });

    socket.on("typing", () => {
      // console.log("Typing event recieved on other User");
      setTyping(true);
    });

    socket.on("stopTyping", () => {
      setTyping(false);
    });

    return () => {
      socket.off("newMessage");
      socket.off("onlineUsers");
      socket.off("typing");
      socket.off("stopTyping");
    };
  }, [socket, user, selectedUser]);

  useEffect(() => {
    if (!selectedUser) return;
    getMessages(selectedUser, jwtToken, setMessages, showMsg);
  }, [selectedUser]);

  const filteredUsers = users.filter((userItem) =>
    userItem.username.toLowerCase().includes(search.toLowerCase()),
  );

  let content;

  if (showUsers) {
    content =
      filteredUsers.length === 0 ? (
        <div className="mt-10 text-center text-gray-500">No users found.</div>
      ) : (
        filteredUsers.map((userItem) => (
          <UserCard key={userItem._id} user={userItem} />
        ))
      );
  } else {
    content = conversations.map((conversation) => (
      <RecentChat key={conversation._id} conversation={conversation} />
    ));
  }

  return (
    <div className="flex h-[calc(100vh-64px-64px)] bg-gray-100">
      {/* Sidebar */}
      <div className="flex w-80 flex-col border-r bg-white shadow-sm">
        {/* Fixed Button */}
        <div className="sticky top-0 z-10 border-b bg-white p-4">
          <button
            onClick={() => setShowUsers(!showUsers)}
            className="w-full rounded-lg bg-blue-600 py-2 text-white transition hover:bg-blue-700"
          >
            {showUsers ? "← Back to Chats" : "+ New Chat"}
          </button>
          {showUsers && (
            <div className="relative mt-3">
              <input
                type="text"
                placeholder="Search users..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2 pr-10 outline-none focus:border-blue-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
            </div>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-2">{content}</div>
      </div>

      {/* Chat Window */}
      <div className="flex flex-1 bg-gray-50">
        {!selectedUser ? <ChatWindow /> : <ShowMessages />}
      </div>
    </div>
  );
};

export default Chat;
