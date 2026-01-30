import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";
import React from "react";

const TabIcons = {
  icon: require("@/assets/icons/icon_fill.png"),
};

export default function TabsLayout() {
  const colorScheme = useColorScheme() ?? "light";
  const activeColor = Colors[colorScheme].tint;
  const inactiveColor = colorScheme === "light" ? "#8E8E93" : "#98989D";

  return (
    <NativeTabs
      backgroundColor={null}
      iconColor={{ default: inactiveColor, selected: activeColor }}
    >
      <NativeTabs.Trigger name="index">
        <Label>Route1</Label>
        <Icon src={TabIcons.icon} />
        {/* <Icon sf='house' /> */}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="tab2">
        <Label>Route2</Label>
        <Icon src={TabIcons.icon} />
        {/* <Icon sf='house' /> */}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="tab3">
        <Label>Route3</Label>
        <Icon src={TabIcons.icon} />
        {/* <Icon sf='house' /> */}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="tab4">
        <Label>Route4</Label>
        <Icon src={TabIcons.icon} />
        {/* <Icon sf='house' /> */}
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="tab5">
        <Label>Route5</Label>
        <Icon src={TabIcons.icon} />
        {/* <Icon sf='house' /> */}
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
