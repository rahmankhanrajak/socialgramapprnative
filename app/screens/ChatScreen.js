import { View, Text, TextInput, Button, FlatList } from "react-native";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { useAuth } from "../context/AuthContext";

export default function ChatScreen({ onBack }) {
  const { auth } = useAuth();
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // 🔴 TEMP: replace with user list later
  const TO_USER_ID = "PASTE_OTHER_USER_ID";

  useEffect(() => {
    const s = io("https://YOUR_BACKEND_DOMAIN", {
      auth: { token: auth.token },
    });

    setSocket(s);

    s.on("chat:message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => s.disconnect();
  }, []);

  const sendMessage = () => {
    socket.emit("chat:one-to-one", {
      toUserId: TO_USER_ID,
      content: text,
    });
    setText("");
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button title="Back to Feed" onPress={onBack} />

      <FlatList
        data={messages}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item }) => (
          <Text>
            {item.fromUserId === auth.user.id ? "Me" : "Them"}: {item.content}
          </Text>
        )}
      />

      <TextInput value={text} onChangeText={setText} placeholder="Message..." />
      <Button title="Send" onPress={sendMessage} />
    </View>
  );
}
