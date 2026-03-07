import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={[styles.square, { backgroundColor: "#6EC1D4" }]}>
        <Text>Square 1</Text>
      </View>

      <View style={[styles.square, { backgroundColor: "#4DB6AC" }]}>
        <Text>Square 2</Text>
      </View>

      <View style={[styles.square, { backgroundColor: "#F45B69" }]}>
        <Text>Square 3</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center", // căn giữa dọc
    alignItems: "center",     // căn giữa ngang
    flexDirection: "row",
    gap: 20
  },

  square: {
    width: 90,
    height: 90,
    justifyContent: "center",
    alignItems: "center"
  }
});