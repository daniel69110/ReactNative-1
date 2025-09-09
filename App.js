import { StyleSheet, Text, View, ScrollView, SafeAreaView } from "react-native";
import UserCard from "./UserCard";

export default function App() {
  const users = [
    {
      id: 1,
      name: "John Doe",
      job: "Développeur React Native",
      rating: "⭐⭐⭐⭐⭐",
      email: "john@example.com",
      phone: "+33 6 12 34 56 78",
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
      id: 2,
      name: "Sarah Connor",
      job: "Designer UX/UI",
      rating: "⭐⭐⭐⭐⭐",
      email: "sarah@example.com",
      phone: "+33 6 87 65 43 21",
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
    },
    {
      id: 3,
      name: "Mike Johnson",
      job: "Chef de projet",
      rating: "⭐⭐⭐⭐",
      email: "mike@example.com",
      phone: "+33 6 11 22 33 44",
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
    },
    {
      id: 4,
      name: "Emma Watson",
      job: "Développeuse Backend",
      rating: "⭐⭐⭐⭐⭐",
      email: "emma@example.com",
      phone: "+33 6 55 66 77 88",
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
    },
    {
      id: 5,
      name: "Paul Martin",
      job: "QA Tester",
      rating: "⭐⭐⭐",
      email: "paul@example.com",
      phone: "+33 6 77 88 99 00",
      avatar: "https://randomuser.me/api/portraits/men/5.jpg",
    },
    {
      id: 6,
      name: "Julie Dupont",
      job: "Scrum Master",
      rating: "⭐⭐⭐⭐",
      email: "julie@example.com",
      phone: "+33 6 22 33 44 55",
      avatar: "https://randomuser.me/api/portraits/women/6.jpg",
    },
    {
      id: 7,
      name: "Antoine Bernard",
      job: "DevOps Engineer",
      rating: "⭐⭐⭐⭐",
      email: "antoine@example.com",
      phone: "+33 6 99 88 77 66",
      avatar: "https://randomuser.me/api/portraits/men/7.jpg",
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>👥 Gestion d'équipe</Text>

        <Text style={styles.sectionTitle}>Profils détaillés</Text>
        {users.slice(0, 2).map((u) => (
          <UserCard key={u.id} user={u} variant="detailed" />
        ))}

        <Text style={styles.sectionTitle}>Autres membres</Text>
        {users.slice(2).map((u) => (
          <UserCard key={u.id} user={u} variant="compact" />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scroll: {
    padding: 16,
    paddingBottom: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 5,
  },
});
