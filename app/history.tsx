import { FlatList, StyleSheet, Text, View } from "react-native";
import { useBP } from "./context/BPContext";

export default function History() {
  const { readings } = useBP();

  return (
    <FlatList
      contentContainerStyle={{ padding: 20 }}
      data={readings}
      keyExtractor={(_, i) => i.toString()}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text>
            {item.systolic}/{item.diastolic} | Pulse {item.pulse}
          </Text>
          <Text style={styles.date}>{item.date}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#EDE9FE",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },
  date: { fontSize: 12, color: "#6B7280" },
});
