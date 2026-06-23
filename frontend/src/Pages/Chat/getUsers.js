import React from "react";
import axios from "axios";

const getUsers = async (jwtToken, setUsers, showMsg) => {
  try {
    const response = await axios.get("http://localhost:3000/api/users", {
      headers: {
        authorization: `Bearer ${jwtToken}`,
      },
    });

    setUsers(response.data.users || []);
  } catch (err) {
    showMsg(err.response?.data?.message || "Failed to load users", "error");
  }
};

export default getUsers;
