import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useBP } from "./context/BPContext";

export default function AddReading() {
  const { addReading } = useBP();
  const router = useRouter();

  const [s, setS] = useState("");
  const [d, setD] = useState("");
  const [p, setP] = useState("");

  const save = () => {
    addReading({
      systolic: Number(s),
      diastolic: Number(d),
      pulse: Number(p),
      date: new Date().toLocaleString(),
    });
    router.back();
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Systolic" keyboardType="numeric" onChangeText={setS} />
      <TextInput style={styles.input} placeholder="Diastolic" keyboardType="numeric" onChangeText={setD} />
      <TextInput style={styles.input} placeholder="Pulse" keyboardType="numeric" onChangeText={setP} />

      <Pressable style={styles.btn} onPress={save}>
        <Text style={{ color: "white" }}>Save Reading</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  btn: {
    backgroundColor: "#7C3AED",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
  },
});
