import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { RouterProvider } from "react-router-dom";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import Layout from "./Layout/Layout.jsx";
import Login from "./Pages/Login/Login.jsx";
import Signup from "./Pages/Signup/Signup.jsx";
import Chat from "./Pages/Chat/Chat.jsx";
import ErrorPage from "./Pages/ErrorPage/ErrorPage.jsx";
import AuthContextProvider from "./Contexts/AuthorizationContext/AuthContextProvider.jsx";
import ShowMsgContextProvider from "./Contexts/ShowMessageContext/ShowMsgContextProvider.jsx";
import Profile from "./Pages/Profile/Profile.jsx";
import Welcome from "./Pages/Welcome/Welcome.jsx";
import MessageContextProvider from "./Contexts/MessageContext/MessageContextProvider.jsx";
import SocketContextProvider from "./Contexts/SocketContext/SocketContextProvider.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Welcome />}></Route>

      <Route path="chats" element={<Chat />} />

      <Route path="login" element={<Login />} />

      <Route path="signup" element={<Signup />} />

      <Route path="profile" element={<Profile />}></Route>

      <Route path="*" element={<ErrorPage />} />
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <AuthContextProvider>
    <ShowMsgContextProvider>
      <MessageContextProvider>
        <SocketContextProvider>
          <RouterProvider router={router} />
        </SocketContextProvider>
      </MessageContextProvider>
    </ShowMsgContextProvider>
  </AuthContextProvider>,
);
