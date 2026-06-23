import React, { useContext, useRef, useState } from "react";
import axios from "axios";
import MessageContext from "../../Contexts/MessageContext/MessageContext";
import AuthContext from "../../Contexts/AuthorizationContext/AuthContext";
import { ShowMsgContext } from "../../Contexts/ShowMessageContext/ShowMsgContextProvider";
import SocketContext from "../../Contexts/SocketContext/SocketContext";

const MessageInput = () => {
  const { text, setText, selectedUser, setMessages } =
    useContext(MessageContext);
  const { jwtToken } = useContext(AuthContext);
  const { showMsg } = useContext(ShowMsgContext);
  const { socket } = useContext(SocketContext);
  const typingTimeoutRef = useRef(null);

  const handleChange = (e) => {
    setText(e.target.value);
    // console.log("Event Emitted from MessageInput.jsx");
    socket.emit("typing", selectedUser._id);
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      console.log("Sending stopTyping");
      socket.emit("stopTyping", selectedUser._id);
    }, 1000);
  };

  const handleSend = async () => {
    if (!text.trim()) {
      return;
    }
    try {
      const response = await axios.post(
        `http://localhost:3000/api/conversations/${selectedUser._id}`,
        {
          text: text,
        },
        {
          headers: {
            authorization: `Bearer ${jwtToken}`,
          },
        },
      );
      setText("");
      setMessages((prev) => [...prev, response.data.newMessage]);
      showMsg("Message sent", "success");
    } catch (err) {
      showMsg(err.response?.data?.message || "Failed to send message", "error");
    }
  };

  return (
    <div className="border-t bg-white p-4">
      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 rounded-full border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500"
          value={text}
          onChange={handleChange}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSend();
          }}
        />

        <button
          className="rounded-full bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700"
          onClick={() => handleSend()}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
