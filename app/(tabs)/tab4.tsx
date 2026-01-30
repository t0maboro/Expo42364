import { useRouter } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";

export default function Tab1Screen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Tab 1 Content</Text>
      <Button title="Push Details" onPress={() => router.push("/details")} />
    </View>
  );
}
