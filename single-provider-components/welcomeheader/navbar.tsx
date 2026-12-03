import React, { useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  Pressable,
  Modal,
  Dimensions,
  StyleSheet,
  Platform,
} from "react-native";
import { useRouter } from "expo-router"; 
import {
  X,
  MoreVertical,
  Briefcase,
  HelpCircle,
  ShieldCheck,
  Globe,
  LogOut,
} from "lucide-react-native"; 

const MENU_ITEMS = [
  {
    key: "services",
    label: "Services & Pricing",
    icon: Briefcase,
    iconColor: "#2563eb",
    route: "/singleprovider-dashboard/profile/services",
  },
  {
    key: "help",
    label: "Help & support",
    icon: HelpCircle,
    iconColor: "#3b82f6",
    route: "/singleprovider-dashboard/profile/Help&Support",
  },
  {
    key: "privacy",
    label: "Privacy & Security",
    icon: ShieldCheck,
    iconColor: "#10b981",
    route: "/singleprovider-dashboard/profile/privacy&security",
  },
  {
    key: "language",
    label: "Language",
    icon: Globe,
    iconColor: "#06b6d4",
    route: "/singleprovider-dashboard/profile/Language",
  },
];

export default function WelcomeHeader({
  name = "Alex Washman",
  avatarSrc,
  notificationCount = 0,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [anchor, setAnchor] = useState({ top: 0, right: 24 });
  const buttonRef = useRef(null);
  const router = useRouter();

  // Measure the button so the dropdown can be placed right under it.
  // (React Native has no "click outside" event, so the menu lives in a
  // transparent Modal whose backdrop closes it when tapped.)
  const openMenu = () => {
    buttonRef.current?.measureInWindow((x, y, width, height) => {
      const screenWidth = Dimensions.get("window").width;
      setAnchor({ top: y + height + 8, right: screenWidth - (x + width) });
      setMenuOpen(true);
    });
  };

  const closeMenu = () => setMenuOpen(false);

  const go = (route) => {
    closeMenu();
    router.push(route);
  };

  const handleLogout = () => {
    closeMenu();
    onLogout?.();
  };

  return (
    <View style={styles.header}>
      {/* Left: avatar + greeting */}
      <View style={styles.left}>
        <View style={styles.avatar}>
          {avatarSrc ? (
            <Image source={{ uri: avatarSrc }} style={styles.avatarImage} />
          ) : (
            <Text style={styles.avatarText}>
              {name.slice(0, 2).toUpperCase()}
            </Text>
          )}
        </View>
        <View>
          <Text style={styles.welcome}>Welcome back,</Text>
          <Text style={styles.name}>{name}</Text>
        </View>
      </View>

      {/* Right: menu button + badge */}
      <View>
        <Pressable
          ref={buttonRef}
          collapsable={false}
          onPress={menuOpen ? closeMenu : openMenu}
          style={({ pressed }) => [
            styles.menuButton,
            pressed && styles.menuButtonPressed,
          ]}
        >
          {menuOpen ? (
            <X size={20} color="#2563eb" />
          ) : (
            <MoreVertical size={20} color="#2563eb" />
          )}
        </Pressable>

        {notificationCount > 0 && (
          <View style={styles.badge} pointerEvents="none">
            <Text style={styles.badgeText}>
              {notificationCount > 9 ? "9+" : notificationCount}
            </Text>
          </View>
        )}
      </View>

      {/* Dropdown */}
      <Modal
        visible={menuOpen}
        transparent
        animationType="fade"
        onRequestClose={closeMenu}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={closeMenu} />
        <View style={[styles.dropdown, { top: anchor.top, right: anchor.right }]}>
          {MENU_ITEMS.map(({ key, label, icon: Icon, iconColor, route }) => (
            <Pressable
              key={key}
              onPress={() => go(route)}
              style={({ pressed }) => [
                styles.item,
                pressed && styles.itemPressed,
              ]}
            >
              <View style={styles.iconCircle}>
                <Icon size={16} color={iconColor} />
              </View>
              <Text style={styles.itemLabel}>{label}</Text>
            </Pressable>
          ))}

          <Pressable
            onPress={handleLogout}
            style={({ pressed }) => [
              styles.item,
              styles.itemLast,
              pressed && styles.logoutPressed,
            ]}
          >
            <View style={[styles.iconCircle, styles.logoutCircle]}>
              <LogOut size={16} color="#ef4444" />
            </View>
            <Text style={styles.logoutLabel}>Log out</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}

const shadow = (elevation, opacity, radius, offsetY) =>
  Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOpacity: opacity,
      shadowRadius: radius,
      shadowOffset: { width: 0, height: offsetY },
    },
    android: { elevation },
  });

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#f3f4f6",
    ...shadow(1, 0.05, 2, 1),
  },
  left: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#fff",
    backgroundColor: "#2563eb",
    alignItems: "center",
    justifyContent: "center",
    ...shadow(1, 0.05, 2, 1),
  },
  avatarImage: { width: "100%", height: "100%" },
  avatarText: { color: "#fff", fontSize: 14, fontWeight: "700" },
  welcome: { color: "#3b82f6", fontSize: 14, fontWeight: "400", lineHeight: 18 },
  name: { color: "#111827", fontSize: 16, fontWeight: "700", lineHeight: 20 },

  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#dbeafe",
    alignItems: "center",
    justifyContent: "center",
  },
  menuButtonPressed: { backgroundColor: "#bfdbfe" },

  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "#ef4444",
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "700" },

  dropdown: {
    position: "absolute",
    width: 224,
    backgroundColor: "#fff",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    overflow: "hidden",
    ...shadow(8, 0.15, 16, 8),
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },
  itemLast: { borderBottomWidth: 0 },
  itemPressed: { backgroundColor: "#f9fafb" },
  logoutPressed: { backgroundColor: "#fef2f2" },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#dbeafe",
    alignItems: "center",
    justifyContent: "center",
  },
  logoutCircle: { backgroundColor: "#fee2e2" },
  itemLabel: { fontSize: 13, fontWeight: "600", color: "#374151" },
  logoutLabel: { fontSize: 13, fontWeight: "700", color: "#ef4444" },
});