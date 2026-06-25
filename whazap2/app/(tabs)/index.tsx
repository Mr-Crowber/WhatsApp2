import { Ionicons } from "@expo/vector-icons";
import { useMemo, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OverflowMenu, useAppTheme } from "./_layout";

type ChatItem = {
  id: string;
  nome: string;
  mensagem: string;
  hora: string;
  unread?: number;
};

const conversas: ChatItem[] = [
  { id: "1", nome: "Juca", mensagem: "⌸ Juca.html", hora: "14:35", unread: 3 },
  { id: "2", nome: "Davi", mensagem: "Eu acho que o Naz...", hora: "12:50" },
  { id: "3", nome: "Apanhados", mensagem: "Japonês: Desculpa aí ent", hora: "09:20" },
  {
    id: "4",
    nome: "Melhor turma de DS do mundo",
    mensagem: "Alexandre: nóis vai ter q recriar o watizap",
    hora: "08:12",
    unread: 1,
  },
  { id: "5", nome: "Júlia imunda", mensagem: "❏ Figurinha", hora: "Ontem" },
];

function ChatRow({
  item,
  colors,
}: {
  item: ChatItem;
  colors: ReturnType<typeof useAppTheme>["colors"];
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 0.985,
        useNativeDriver: true,
        speed: 30,
        bounciness: 0,
      }),
      Animated.timing(opacity, {
        toValue: 0.92,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const pressOut = () => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 30,
        bounciness: 6,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Pressable onPressIn={pressIn} onPressOut={pressOut}>
      <Animated.View style={{ transform: [{ scale }], opacity }}>
        <View style={stylesRow(colors).conversa}>
          <View style={stylesRow(colors).avatar}>
            <Text style={stylesRow(colors).avatarTexto}>{item.nome.charAt(0).toUpperCase()}</Text>
          </View>

          <View style={stylesRow(colors).info}>
            <View style={stylesRow(colors).rowTop}>
              <Text style={[stylesRow(colors).nome, { color: colors.text }]} numberOfLines={1}>
                {item.nome}
              </Text>
              <Text style={[stylesRow(colors).hora, { color: colors.subtext }]}>{item.hora}</Text>
            </View>

            <View style={stylesRow(colors).rowBottom}>
              <Text style={[stylesRow(colors).mensagem, { color: colors.subtext }]} numberOfLines={1}>
                {item.mensagem}
              </Text>

              {item.unread ? (
                <View style={[stylesRow(colors).badge, { backgroundColor: colors.badge }]}>
                  <Text style={stylesRow(colors).badgeText}>{item.unread}</Text>
                </View>
              ) : null}
            </View>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

function stylesRow(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    conversa: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 12,
      marginHorizontal: 4,
      borderRadius: 18,
    },
    avatar: {
      width: 56,
      height: 56,
      borderRadius: 28,
      backgroundColor: colors.green,
      justifyContent: "center",
      alignItems: "center",
    },
    avatarTexto: {
      color: "#fff",
      fontSize: 21,
      fontWeight: "700",
    },
    info: {
      flex: 1,
      marginLeft: 14,
      paddingBottom: 2,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors.border,
      paddingRight: 4,
    },
    rowTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
    },
    rowBottom: {
      marginTop: 5,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 10,
    },
    nome: {
      flex: 1,
      fontSize: 16,
      fontWeight: "600",
    },
    mensagem: {
      flex: 1,
      fontSize: 14,
    },
    hora: {
      fontSize: 12,
      fontWeight: "500",
    },
    badge: {
      minWidth: 20,
      height: 20,
      borderRadius: 10,
      paddingHorizontal: 6,
      justifyContent: "center",
      alignItems: "center",
    },
    badgeText: {
      color: "#fff",
      fontSize: 11,
      fontWeight: "700",
    },
  });
}

export default function Index() {
  const { colors } = useAppTheme();
  const [menuVisible, setMenuVisible] = useState(false);
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["top"]}>
      <View style={styles.header}>
        <Text style={[styles.logo, { color: colors.text }]}>WhatsApp 2</Text>

        <View style={styles.headerIcons}>
          <Pressable style={styles.iconButton}>
            <Ionicons name="camera-outline" size={23} color={colors.icon} />
          </Pressable>

          <Pressable style={styles.iconButton} onPress={() => setMenuVisible(true)}>
            <Ionicons name="ellipsis-vertical" size={23} color={colors.icon} />
          </Pressable>
        </View>
      </View>

      <View style={styles.searchWrap}>
        <View style={[styles.searchBar, { backgroundColor: colors.surface }]}>
          <Ionicons name="search" size={18} color={colors.subtext} />
          <TextInput
            placeholder="Pergunte à Meta AI ou pesquise"
            placeholderTextColor={colors.subtext}
            style={[styles.searchInput, { color: colors.text }]}
          />
        </View>
      </View>

      <View style={styles.filterRow}>
        <View style={[styles.filterPill, { backgroundColor: colors.greenSoft }]}>
          <Text style={[styles.filterText, { color: colors.chipText }]}>Todas</Text>
        </View>
        <View style={[styles.filterPill, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={[styles.filterText, { color: colors.subtext }]}>Não lidas</Text>
        </View>
        <View style={[styles.filterPill, { backgroundColor: colors.surfaceAlt }]}>
          <Text style={[styles.filterText, { color: colors.subtext }]}>Favoritas</Text>
        </View>
      </View>

      <FlatList
        data={conversas}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => <ChatRow item={item} colors={colors} />}
      />

      <Pressable style={[styles.botaoFlutuante, { backgroundColor: colors.green }]}>
        <Ionicons name="chatbubble" size={26} color="#FFFFFF" />
      </Pressable>

      <OverflowMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />
    </SafeAreaView>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    container: { flex: 1 },
    header: {
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: 14,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    logo: {
      fontSize: 28,
      fontWeight: "700",
      letterSpacing: -0.4,
    },
    headerIcons: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    iconButton: {
      width: 38,
      height: 38,
      borderRadius: 19,
      justifyContent: "center",
      alignItems: "center",
    },
    searchWrap: {
      paddingHorizontal: 16,
      paddingBottom: 10,
    },
    searchBar: {
      height: 46,
      borderRadius: 23,
      paddingHorizontal: 14,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
    },
    searchInput: {
      flex: 1,
      fontSize: 15,
      paddingVertical: 0,
    },
    filterRow: {
      flexDirection: "row",
      gap: 10,
      paddingHorizontal: 16,
      paddingBottom: 8,
      paddingTop: 4,
    },
    filterPill: {
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 18,
    },
    filterText: {
      fontSize: 13,
      fontWeight: "600",
    },
    listContent: {
      paddingBottom: 120,
      paddingTop: 4,
    },
    botaoFlutuante: {
      position: "absolute",
      right: 20,
      bottom: 22,
      width: 60,
      height: 60,
      borderRadius: 30,
      justifyContent: "center",
      alignItems: "center",
      elevation: 5,
      shadowColor: "#000",
      shadowOpacity: 0.2,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
    },
  });
}