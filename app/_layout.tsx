import { Stack } from "expo-router";
import { BPProvider } from "./context/BPContext";


export default function RootLayout() {
  return (
    <BPProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#6A5ACD" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "600" },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Blood Pressure Dashboard ❤️",
          }}
        />

        <Stack.Screen
          name="add-reading"
          options={{
            title: "Add Reading ➕",
          }}
        />

        <Stack.Screen
          name="history"
          options={{
            title: "History 📜",
          }}
        />

        <Stack.Screen
          name="insights"
          options={{
            title: "Insights 📊",
          }}
        />

        <Stack.Screen
          name="status"
          options={{
            title: "Status 🫀",
          }}
        />
      </Stack>
    </BPProvider>
  );
}
