import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const MOCK_ITEMS = Array.from({ length: 20 }, (_, i) => ({
  id: `${i}`,
  title: `Record Item #${i + 1}`,
  timestamp: new Date().toLocaleTimeString(),
}));

export default function Tab1Screen() {
  const router = useRouter();
  const navigation = useNavigation();

  const [refreshing, setRefreshing] = useState(false);
  const [items, setItems] = useState(MOCK_ITEMS);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      console.log("Tab 1 focused - Useful for re-fetching data");
    });
    return unsubscribe;
  }, [navigation]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setItems((prev) => [...prev].reverse());
    setRefreshing(false);
  }, []);

  const renderItem = ({ item }: { item: (typeof MOCK_ITEMS)[0] }) => (
    <TouchableOpacity
      style={styles.itemCard}
      onPress={() =>
        router.push({
          pathname: "/details",
          params: { id: item.id, category: "internal_audit" },
        })
      }
    >
      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemSubtitle}>Last updated: {item.timestamp}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#CCC" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.statsContainer}>
        <Text style={styles.statsText}>Active Records: {items.length}</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#007AFF"
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text>No records found.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  statsContainer: {
    padding: 15,
    backgroundColor: "#FFF",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#C6C6C8",
  },
  statsText: {
    fontWeight: "600",
    color: "#3A3A3C",
  },
  listContent: {
    paddingVertical: 10,
  },
  itemCard: {
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#1C1C1E",
  },
  itemSubtitle: {
    fontSize: 13,
    color: "#8E8E93",
    marginTop: 4,
  },
  emptyState: {
    marginTop: 100,
    alignItems: "center",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 20,
    backgroundColor: "#007AFF",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
});
