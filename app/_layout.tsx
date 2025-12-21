import { Stack } from "expo-router";
import { BPProvider } from "./context/BPContext";

export default function RootLayout() {
  return (
    <BPProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#F5F3FF" },
          headerTintColor: "#4C1D95",
          headerTitleStyle: { fontWeight: "600" },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Dashboard" }} />
        <Stack.Screen name="add-reading" options={{ title: "Add Reading" }} />
        <Stack.Screen name="history" options={{ title: "History" }} />
        <Stack.Screen name="insights" options={{ title: "Insights" }} />
        <Stack.Screen name="status" options={{ title: "Health Status" }} />
      </Stack>
    </BPProvider>
  );
}
