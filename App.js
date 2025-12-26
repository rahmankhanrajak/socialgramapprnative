import { useState } from "react";
import { AuthProvider, useAuth } from "./app/context/AuthContext";
import LoginScreen from "./app/screens/LoginScreen";
import FeedScreen from "./app/screens/FeedScreen";
import ChatScreen from "./app/screens/ChatScreen";

function Main() {
  const { auth } = useAuth();
  const [screen, setScreen] = useState("login");

  if (!auth) {
    return <LoginScreen onSuccess={() => setScreen("feed")} />;
  }

  if (screen === "feed") {
    return <FeedScreen onGoToChat={() => setScreen("chat")} />;
  }

  return <ChatScreen onBack={() => setScreen("feed")} />;
}

export default function App() {
  return (
    <AuthProvider>
      <Main />
    </AuthProvider>
  );
}
