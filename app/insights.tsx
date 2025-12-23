import { StyleSheet, Text, View } from "react-native";
import { useBP } from "./context/BPContext";

export default function Insights() {
  const { readings } = useBP();

  if (readings.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.empty}>No readings yet 📭</Text>
      </View>
    );
  }

  // Average calculation
  const avgSys =
    readings.reduce((sum, r) => sum + r.systolic, 0) / readings.length;
  const avgDia =
    readings.reduce((sum, r) => sum + r.diastolic, 0) / readings.length;

  // Today count
  const today = new Date().toDateString();
  const todayCount = readings.filter(
    (r) => new Date(r.date).toDateString() === today
  ).length;

  // Status
  let status = "🟢 Normal";
  if (avgSys >= 130 || avgDia >= 80) status = "🔴 High";
  else if (avgSys >= 120) status = "🟡 Elevated";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Health Insights</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Average BP</Text>
        <Text style={styles.value}>
          {avgSys.toFixed(0)} / {avgDia.toFixed(0)}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Today’s Readings</Text>
        <Text style={styles.value}>{todayCount}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Current Status</Text>
        <Text style={styles.status}>{status}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F6FA",
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 20,
    color: "#333",
  },
  card: {
    backgroundColor: "#FFF",
    padding: 16,
    borderRadius: 14,
    marginBottom: 16,
    elevation: 2,
  },
  label: {
    fontSize: 14,
    color: "#666",
  },
  value: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 6,
  },
  status: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 6,
  },
  empty: {
    fontSize: 18,
    color: "#666",
    textAlign: "center",
    marginTop: 50,
  },
});
