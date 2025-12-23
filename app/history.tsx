import { FlatList, StyleSheet, Text, View } from "react-native";
import { useBP } from "./context/BPContext";

export default function History() {
  const { readings } = useBP();

  return (
    <View style={styles.container}>
      <FlatList
        data={readings}
        keyExtractor={(_, i) => i.toString()}
        ListEmptyComponent={<Text>No readings yet</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>Systolic: {item.systolic}</Text>
            <Text>Diastolic: {item.diastolic}</Text>
            <Text>Pulse: {item.pulse}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  date: { fontSize: 12, color: "#666" },
});
