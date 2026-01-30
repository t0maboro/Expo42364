import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

const CATEGORIES = ["All", "Pending", "Reviewed", "Archived"];

export default function Tab1Screen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const mockData = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: `local-uuid-${i}`,
      title: `Internal Report #${1000 + i}`,
      priority: i % 5 === 0 ? "High" : "Low",
      status: i % 2 === 0 ? "Pending" : "Reviewed",
    }));
  }, []);

  const filteredData = useMemo(() => {
    if (selectedCategory === "All") return mockData;
    return mockData.filter((item) => item.status === selectedCategory);
  }, [selectedCategory, mockData]);

  const renderItem = ({ item }: { item: (typeof mockData)[0] }) => (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        { width: width - 32 },
        pressed && styles.cardPressed,
      ]}
      onPress={() =>
        router.push({
          pathname: "/details",
          params: { id: item.id, priority: item.priority },
        })
      }
    >
      <View
        style={[
          styles.priorityTag,
          item.priority === "High" ? styles.bgHigh : styles.bgLow,
        ]}
      />
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <View style={styles.badgeRow}>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
          <Text style={styles.idText}>{item.id}</Text>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#AEAEB2" />
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.filterContainer}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(cat) => cat}
          contentContainerStyle={styles.filterList}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedCategory(item)}
              style={[
                styles.filterChip,
                selectedCategory === item && styles.filterChipActive,
              ]}
            >
              <Text
                style={[
                  styles.filterLabel,
                  selectedCategory === item && styles.filterLabelActive,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          )}
        />
      </View>

      <FlatList
        data={filteredData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        removeClippedSubviews={true}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F2F7",
  },
  filterContainer: {
    backgroundColor: "#FFF",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#C6C6C8",
  },
  filterList: {
    paddingHorizontal: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#E5E5EA",
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: "#007AFF",
  },
  filterLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#3A3A3C",
  },
  filterLabelActive: {
    color: "#FFF",
  },
  listContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.8,
    backgroundColor: "#F2F2F7",
  },
  priorityTag: {
    width: 4,
    height: "100%",
    borderRadius: 2,
    marginRight: 12,
  },
  bgHigh: { backgroundColor: "#FF3B30" },
  bgLow: { backgroundColor: "#5856D6" },
  cardBody: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1C1C1E",
    marginBottom: 4,
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusBadge: {
    backgroundColor: "#E8F2FF",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#007AFF",
    textTransform: "uppercase",
  },
  idText: {
    fontSize: 12,
    color: "#8E8E93",
  },
});
