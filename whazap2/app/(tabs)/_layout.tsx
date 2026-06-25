import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { createContext, useContext, useMemo, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

type AppTheme = "light" | "dark";

type AppColors = {
  background: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  subtext: string;
  icon: string;
  green: string;
  greenSoft: string;
  chipText: string;
  danger: string;
  badge: string;
};

const lightColors: AppColors = {
  background: "#F7F8FA",
  surface: "#FFFFFF",
  surfaceAlt: "#F0F2F5",
  border: "#E9EAEC",
  text: "#111B21",
  subtext: "#667781",
  icon: "#111B21",
  green: "#25D366",
  greenSoft: "#E7FCEB",
  chipText: "#128C7E",
  danger: "#E53935",
  badge: "#25D366",
};

const darkColors: AppColors = {
  background: "#0B141A",
  surface: "#111B21",
  surfaceAlt: "#1F2C34",
  border: "#1F2C34",
  text: "#E9EDEF",
  subtext: "#8696A0",
  icon: "#E9EDEF",
  green: "#25D366",
  greenSoft: "#183629",
  chipText: "#7BFFB4",
  danger: "#FF6B6B",
  badge: "#25D366",
};

type ThemeContextValue = {
  theme: AppTheme;
  isDark: boolean;
  colors: AppColors;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useAppTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useAppTheme must be used inside AppThemeProvider");
  }
  return ctx;
}

function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<AppTheme>("light");

  const value = useMemo<ThemeContextValue>(() => {
    const colors = theme === "dark" ? darkColors : lightColors;

    return {
      theme,
      isDark: theme === "dark",
      colors,
      toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
    };
  }, [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

type MenuProps = {
  visible: boolean;
  onClose: () => void;
};

function MenuItem({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  const { colors } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.item,
        { backgroundColor: pressed ? colors.surfaceAlt : "transparent" },
      ]}
    >
      <Ionicons name={icon} size={20} color={colors.icon} />
      <Text style={[styles.itemText, { color: colors.text }]}>{label}</Text>
    </Pressable>
  );
}

export function OverflowMenu({ visible, onClose }: MenuProps) {
  const { colors, isDark, toggleTheme } = useAppTheme();

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <View style={styles.root}>
        <Pressable
          style={[
            StyleSheet.absoluteFillObject,
            {
              backgroundColor: isDark ? "rgba(0,0,0,0.55)" : "rgba(0,0,0,0.18)",
            },
          ]}
          onPress={onClose}
        />

        <View
          style={[
            styles.menu,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              shadowColor: "#000",
            },
          ]}
        >
          <MenuItem icon="chatbubble-ellipses-outline" label="Nova conversa" onPress={onClose} />
          <MenuItem icon="people-outline" label="Nova comunidade" onPress={onClose} />
          <MenuItem icon="bookmark-outline" label="Mensagens favoritas" onPress={onClose} />
          <MenuItem
            icon={isDark ? "sunny-outline" : "moon-outline"}
            label={isDark ? "Tema claro" : "Tema escuro"}
            onPress={() => {
              toggleTheme();
              onClose();
            }}
          />
          <MenuItem icon="settings-outline" label="Configurações" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}

function TabsContent() {
  const { colors, isDark } = useAppTheme();

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} translucent />
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: true,
          tabBarActiveTintColor: colors.green,
          tabBarInactiveTintColor: colors.subtext,
          tabBarLabelPosition: "below-icon",
          tabBarStyle: {
            height: 96,
            paddingTop: 10,
            paddingBottom: 24,
            borderTopWidth: StyleSheet.hairlineWidth,
            borderTopColor: colors.border,
            backgroundColor: colors.surface,
            elevation: 10,
          },
          tabBarItemStyle: {
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
            paddingTop: 6,
            paddingBottom: 6,
          },
          tabBarIconStyle: {
            marginBottom: 1,
          },
          tabBarItemStyle: {
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
            paddingTop: 1,
            paddingBottom: 1,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Conversas",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="chatbubble" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="atualizacoes"
          options={{
            title: "Atualizações",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="sync-circle" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="ligacoes"
          options={{
            title: "Ligações",
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="call" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}

export default function TabLayout() {
  return (
    <AppThemeProvider>
      <TabsContent />
    </AppThemeProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  menu: {
    position: "absolute",
    top: 72,
    right: 14,
    minWidth: 230,
    borderRadius: 18,
    borderWidth: 1,
    paddingVertical: 8,
    overflow: "hidden",
    elevation: 8,
  },
  item: {
    minHeight: 48,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  itemText: {
    fontSize: 15,
    fontWeight: "500",
  },
});