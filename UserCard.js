import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function UserCard({ user, variant = "detailed" }) {
  if (variant === "compact") {
    return (
      <View style={styles.cardCompact}>
        <Image source={{ uri: user.avatar }} style={styles.avatarSmall} />
        <View style={styles.userInfoCompact}>
          <Text style={styles.name}>{user.name}</Text>
          <Text>{user.job}</Text>
        </View>
        <TouchableOpacity style={styles.buttonSmall}>
          <Text>💬</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{user.name}</Text>
          <Text>{user.job}</Text>
          <Text>{user.rating}</Text>
        </View>
      </View>

      <View>
        <Text>Email: {user.email}</Text>
        <Text>Tel: {user.phone}</Text>
      </View>

      <TouchableOpacity style={styles.contactButton}>
        <Text style={{ color: "white" }}>Contacter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#8bd0f0ff",
    padding: 20,
    margin: 16,
    borderRadius: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 12,
  },
  name: {
    fontWeight: "bold",
    fontSize: 16,
  },
  contactButton: {
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },

 
  cardCompact: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e0f7fa",
    margin: 10,
    padding: 10,
    borderRadius: 8,
  },
  avatarSmall: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  userInfoCompact: {
    flex: 1,
  },
  buttonSmall: {
    backgroundColor: "#90caf9",
    padding: 8,
    borderRadius: 20,
  },
});
