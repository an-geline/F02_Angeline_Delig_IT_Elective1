// ChatScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";

export default function ChatScreen({ navigation }) {
  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "Hello!",
      fromMe: false,
      avatar: require("./assets/delig.jpg"),
    },
    {
      id: "2",
      text: "Hi, how are you?",
      fromMe: true,
      avatar: require("./assets/deligs.jpg"),
    },
    {
      id: "3",
      text: "I’m good, thanks! What about you?",
      fromMe: false,
      avatar: require("./assets/delig.jpg"),
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (input.trim().length === 0) return;
    const newMessage = {
      id: (messages.length + 1).toString(),
      text: input.trim(),
      fromMe: true,
      avatar: require("./assets/deligs.jpg"),
    };
    setMessages([...messages, newMessage]);
    setInput("");
  };

  const renderItem = ({ item }) => (
    <View
      style={[
        styles.messageContainer,
        item.fromMe ? styles.rightMessage : styles.leftMessage,
      ]}
    >
      {!item.fromMe && <Image source={item.avatar} style={styles.avatar} />}
      <View
        style={[
          styles.bubble,
          item.fromMe ? styles.bubbleRight : styles.bubbleLeft,
        ]}
      >
        <Text style={[styles.messageText, item.fromMe && { color: "#fff" }]}>
          {item.text}
        </Text>
      </View>
      {item.fromMe && <Image source={item.avatar} style={styles.avatar} />}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Chats</Text>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.navigate("Comments")}
        >
          <Text style={styles.headerButtonText}>Comments</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={80}
      >
        <FlatList
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          style={styles.messageList}
          contentContainerStyle={{ paddingBottom: 10 }}
        />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Type your message..."
            value={input}
            onChangeText={setInput}
            placeholderTextColor="#999"
          />
          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendButtonText}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f4f6fa",
  },
  header: {
    height: 65,
    backgroundColor: "#0078FF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  headerButton: {
    backgroundColor: "#fff",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  headerButtonText: {
    color: "#0078FF",
    fontWeight: "600",
    fontSize: 14,
  },
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  messageList: {
    flex: 1,
    padding: 12,
  },
  messageContainer: {
    flexDirection: "row",
    marginVertical: 6,
    alignItems: "flex-end",
  },
  leftMessage: {
    justifyContent: "flex-start",
    alignSelf: "flex-start",
  },
  rightMessage: {
    justifyContent: "flex-end",
    alignSelf: "flex-end",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 6,
  },
  bubble: {
    padding: 12,
    borderRadius: 20,
    maxWidth: "75%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  bubbleLeft: {
    backgroundColor: "#fff",
  },
  bubbleRight: {
    backgroundColor: "#0078FF",
  },
  messageText: {
    fontSize: 16,
    color: "#333",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  input: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 10,
    fontSize: 16,
    color: "#000",
  },
  sendButton: {
    backgroundColor: "#0078FF",
    borderRadius: 25,
    padding: 12,
    marginLeft: 8,
  },
  sendButtonText: {
    color: "#fff",
    fontSize: 18,
  },
});
