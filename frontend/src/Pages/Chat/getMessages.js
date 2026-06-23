import React from "react";
import axios from "axios";

const getMessages = async (selectedUser, jwtToken, setMessages, showMsg) => {
  try {
    const response = await axios.get(
      `http://localhost:3000/api/conversations/${selectedUser._id}/messages`,
      {
        headers: {
          authorization: `Bearer ${jwtToken}`,
        },
      },
    );

    setMessages(response.data.messages);
  } catch (err) {
    showMsg(err.response?.data?.message || "Failed to load messages", "error");
  }
};

export default getMessages;
