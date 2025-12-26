import { View, Text, TextInput, Button, FlatList } from "react-native";
import { useEffect, useState } from "react";
import { API } from "../api/api";
import { useAuth } from "../context/AuthContext";

export default function FeedScreen({ onGoToChat }) {
  const { auth } = useAuth();
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");

  const loadPosts = async () => {
    const res = await API.get("/posts", {
      headers: { Authorization: `Bearer ${auth.token}` },
    });
    setPosts(res.data);
  };

  const createPost = async () => {
    await API.post(
      "/posts",
      { content },
      { headers: { Authorization: `Bearer ${auth.token}` } }
    );
    setContent("");
    loadPosts();
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text>Welcome {auth.user.name}</Text>

      <TextInput
        placeholder="What's on your mind?"
        value={content}
        onChangeText={setContent}
      />
      <Button title="Post" onPress={createPost} />

      <Button title="Go to Chat" onPress={onGoToChat} />

      <FlatList
        data={posts}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <Text>
            {item.userId?.name}: {item.content}
          </Text>
        )}
      />
    </View>
  );
}
