import React from "react";
import { StyleSheet, View } from "react-native";
import { RootNavigator } from "./src/navigation";
// This assumes you have an index.tsx or index.js inside src/navigation

export default function App() {
  return (
    <View style={styles.container}>
      <RootNavigator />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
