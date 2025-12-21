import { StyleSheet, Text, View } from "react-native";
import { useBP } from "./context/BPContext";

export default function Status() {
  const { readings } = useBP();
  const latest = readings[0];

  if (!latest) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>No data yet</Text>
      </View>
    );
  }

  let emoji = "💚";
  let message = "You're doing great!";
  let bg = "#DCFCE7";

  if (latest.systolic > 130 || latest.diastolic > 80) {
    emoji = "⚠️";
    message = "Take care! BP is high";
    bg = "#FEE2E2";
  }

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emoji: { fontSize: 60 },
  text: { fontSize: 22, fontWeight: "600", marginTop: 16 },
});
