import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useBP } from "./context/BPContext";

export default function AddReading() {
  const [systolic, setSystolic] = useState("");
  const [diastolic, setDiastolic] = useState("");
  const [pulse, setPulse] = useState("");

  const { addReading } = useBP();
  const router = useRouter();

  const handleSave = () => {
    // save locally in context
    addReading({
      systolic: Number(systolic),
      diastolic: Number(diastolic),
      pulse: Number(pulse),
    });

    // go back after saving
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Blood Pressure</Text>

      <TextInput
        style={styles.input}
        placeholder="Systolic (e.g. 120)"
        keyboardType="numeric"
        value={systolic}
        onChangeText={setSystolic}
      />

      <TextInput
        style={styles.input}
        placeholder="Diastolic (e.g. 80)"
        keyboardType="numeric"
        value={diastolic}
        onChangeText={setDiastolic}
      />

      <TextInput
        style={styles.input}
        placeholder="Pulse (e.g. 72)"
        keyboardType="numeric"
        value={pulse}
        onChangeText={setPulse}
      />

      <Pressable style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Reading</Text>
      </Pressable>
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
  input: {
    borderWidth: 1,
    borderColor: "#CCC",
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 14,
    backgroundColor: "#FFF",
  },
  button: {
    backgroundColor: "#6A5ACD",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
