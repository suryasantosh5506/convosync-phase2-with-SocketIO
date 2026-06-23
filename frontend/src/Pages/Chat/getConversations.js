import React from "react";
import axios from "axios";

const getConversations = async (jwtToken, setConversations, showMsg) => {
  try {
    const response = await axios.get(
      "http://localhost:3000/api/conversations",
      {
        headers: {
          authorization: `Bearer ${jwtToken}`,
        },
      },
    );

    setConversations(response.data.conversations || []);
  } catch (err) {
    showMsg(
      err.response?.data?.message || "Failed to load conversations",
      "error",
    );
  }
};

export default getConversations;
