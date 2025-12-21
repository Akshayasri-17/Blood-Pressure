import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";
import { BarChart, LineChart, ProgressChart } from "react-native-chart-kit";
import { useBP } from "./context/BPContext";

const screenWidth = Dimensions.get("window").width;

export default function Insights() {
  const { readings } = useBP();

  const systolic = readings.slice(0, 6).map(r => r.systolic).reverse();
  const pulse = readings.slice(0, 6).map(r => r.pulse).reverse();

  const healthScore =
    readings.length === 0
      ? 0.8
      : readings[0].systolic < 120
      ? 0.9
      : 0.6;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Health Insights 💜</Text>

      {/* Donut Chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Overall Health</Text>
        <ProgressChart
          data={{ labels: ["Health"], data: [healthScore] }}
          width={screenWidth - 40}
          height={180}
          strokeWidth={14}
          radius={60}
          chartConfig={chartConfig}
          hideLegend={false}
        />
        <Text style={styles.goodText}>
          {healthScore > 0.7 ? "You're doing good 😊" : "Needs attention ⚠️"}
        </Text>
      </View>

      {/* Line Chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Blood Pressure Trend</Text>
        {systolic.length === 0 ? (
          <Text style={styles.noData}>No data yet</Text>
        ) : (
          <LineChart
            data={{
              labels: systolic.map((_, i) => `${i + 1}`),
              datasets: [{ data: systolic }],
            }}
            width={screenWidth - 40}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />
        )}
      </View>

      {/* Bar Chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Pulse Comparison</Text>
        {pulse.length === 0 ? (
          <Text style={styles.noData}>No data yet</Text>
        ) : (
          <BarChart
            data={{
              labels: pulse.map((_, i) => `${i + 1}`),
              datasets: [{ data: pulse }],
            }}
            width={screenWidth - 40}
            height={220}
            chartConfig={chartConfig}
            style={styles.chart}
          />
        )}
      </View>
    </ScrollView>
  );
}

const chartConfig = {
  backgroundGradientFrom: "#020617",
  backgroundGradientTo: "#020617",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(139, 92, 246, ${opacity})`,
  labelColor: () => "#CBD5E1",
  propsForDots: {
    r: "6",
    strokeWidth: "2",
    stroke: "#22D3EE",
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#E9D5FF",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#0F172A",
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },
  cardTitle: {
    color: "#E9D5FF",
    fontSize: 16,
    marginBottom: 10,
  },
  goodText: {
    textAlign: "center",
    marginTop: 10,
    color: "#A7F3D0",
    fontSize: 16,
  },
  noData: {
    color: "#94A3B8",
    textAlign: "center",
    marginVertical: 20,
  },
  chart: {
    borderRadius: 16,
  },
});
