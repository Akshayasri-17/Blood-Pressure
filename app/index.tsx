import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useBP } from "./context/BPContext";

export default function Dashboard() {
  const router = useRouter();
  const { readings } = useBP();
  const latest = readings[0];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Blood Pressure 💜</Text>

      {!latest ? (
        <Text style={styles.noData}>No readings yet</Text>
      ) : (
        <View style={styles.card}>
          <Text style={styles.bp}>
            {latest.systolic} / {latest.diastolic}
          </Text>
          <Text>Pulse: {latest.pulse}</Text>
          <Text style={styles.date}>{latest.date}</Text>
        </View>
      )}

      <View style={styles.grid}>
        <Pressable style={styles.box} onPress={() => router.push("add-reading")}>
          <Text>➕ Add</Text>
        </Pressable>

        <Pressable style={styles.box} onPress={() => router.push("history")}>
          <Text>📜 History</Text>
        </Pressable>

        <Pressable style={styles.box} onPress={() => router.push("insights")}>
          <Text>📊 Insights</Text>
        </Pressable>

        <Pressable style={styles.box} onPress={() => router.push("status")}>
          <Text>😊 Status</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#F5F3FF" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 20 },
  noData: { color: "#6B7280" },
  card: {
    backgroundColor: "#DDD6FE",
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
  },
  bp: { fontSize: 36, fontWeight: "700" },
  date: { fontSize: 12, color: "#6B7280" },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  box: {
    width: "48%",
    backgroundColor: "#EDE9FE",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
  },
});
