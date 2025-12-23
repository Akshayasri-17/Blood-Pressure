import { View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useBP } from "./context/BPContext";
import { AnimatedCircularProgress } from "react-native-circular-progress";

export default function Home() {
  const router = useRouter();
  const { readings } = useBP();

  const latest = readings[0];
  const sys = latest?.systolic ?? 0;
  const dia = latest?.diastolic ?? 0;

  const status =
    sys < 120 && dia < 80 ? "Normal" : sys < 140 ? "Elevated" : "High";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Blood Pressure</Text>

      <AnimatedCircularProgress
        size={220}
        width={18}
        fill={(sys / 180) * 100}
        tintColor="#20c997"
        backgroundColor="#e9ecef"
      >
        {() => (
          <View style={styles.center}>
            <Text style={styles.bp}>{sys}/{dia}</Text>
            <Text style={styles.unit}>mmHg</Text>
            <Text style={styles.status}>{status}</Text>
          </View>
        )}
      </AnimatedCircularProgress>

      <View style={styles.buttons}>
        <Pressable style={styles.btn} onPress={() => router.push("/add-reading")}>
          <Text>➕ Add Reading</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={() => router.push("/history")}>
          <Text>📜 History</Text>
        </Pressable>
        <Pressable style={styles.btn} onPress={() => router.push("/insights")}>
          <Text>📊 Insights</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 20 },
  center: { alignItems: "center" },
  bp: { fontSize: 36, fontWeight: "bold" },
  unit: { color: "#666" },
  status: { marginTop: 6, color: "#20c997", fontWeight: "600" },
  buttons: { marginTop: 30, width: "80%" },
  btn: {
    backgroundColor: "#f1f3f5",
    padding: 14,
    borderRadius: 14,
    marginVertical: 6,
    alignItems: "center",
  },
});
