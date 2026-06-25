import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useRef, useState } from "react";
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OverflowMenu, useAppTheme } from "./_layout";

const ligacoes = [
  { id: "1", nome: "Júlia Imunda", tipo: "recebida", horario: "Hoje, 14:35" },
  { id: "2", nome: "Júlia Imunda", tipo: "perdida", horario: "Hoje, 10:12" },
  { id: "3", nome: "Davi", tipo: "realizada", horario: "Ontem, 20:45" },
  { id: "4", nome: "Apanhados", tipo: "recebida", horario: "Ontem, 16:08" },
];

function PressScale({ children }: { children: React.ReactNode }) {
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
      <Animated.View style={{ transform: [{ scale }], opacity }}>{children}</Animated.View>
    </Pressable>
  );
}

export default function Ligacoes() {
  const { colors } = useAppTheme();
  const [menuVisible, setMenuVisible] = useState(false);
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.titulo, { color: colors.text }]}>Ligações</Text>

          <View style={styles.headerIcons}>
            <Pressable style={styles.iconButton}>
              <Ionicons name="search" size={23} color={colors.icon} />
            </Pressable>

            <Pressable style={styles.iconButton} onPress={() => setMenuVisible(true)}>
              <Ionicons name="ellipsis-vertical" size={23} color={colors.icon} />
            </Pressable>
          </View>
        </View>

        <Text style={[styles.secaoTitulo, { color: colors.text }]}>Favoritos</Text>

        <PressScale>
          <View style={styles.favoritos}>
            <View style={[styles.favoritoIcon, { backgroundColor: colors.green }]}>
              <Ionicons name="heart" size={24} color="white" />
            </View>
            <Text style={[styles.nome, { color: colors.text }]}>Adicionar aos favoritos</Text>
          </View>
        </PressScale>

        <Text style={[styles.secaoTitulo, { color: colors.text }]}>Recentes</Text>

        {ligacoes.map((ligacao) => {
          const missed = ligacao.tipo === "perdida";

          return (
            <PressScale key={ligacao.id}>
              <View style={styles.ligacao}>
                <View style={[styles.avatar, { backgroundColor: colors.green }]}>
                  <Text style={styles.avatarTexto}>{ligacao.nome.charAt(0).toUpperCase()}</Text>
                </View>

                <View style={styles.info}>
                  <Text style={[styles.nome, { color: colors.text }]}>{ligacao.nome}</Text>

                  <View style={styles.infoLigacao}>
                    <Ionicons
                      name={missed ? "arrow-down" : "arrow-up"}
                      size={14}
                      color={missed ? colors.danger : colors.green}
                    />
                    <Text style={[styles.subtitulo, { color: colors.subtext }]}>{ligacao.horario}</Text>
                  </View>
                </View>

                <Ionicons name="call" size={22} color={colors.green} />
              </View>
            </PressScale>
          );
        })}
      </ScrollView>

      <Pressable style={[styles.botaoFlutuante, { backgroundColor: colors.green }]}>
        <Ionicons name="call" size={26} color="white" />
      </Pressable>

      <OverflowMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />
    </SafeAreaView>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: 110,
    },
    header: {
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: 14,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    titulo: {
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
    secaoTitulo: {
      fontSize: 19,
      fontWeight: "700",
      marginHorizontal: 16,
      marginBottom: 12,
    },
    favoritos: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingBottom: 22,
    },
    favoritoIcon: {
      width: 55,
      height: 55,
      borderRadius: 28,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 14,
    },
    ligacao: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    avatar: {
      width: 55,
      height: 55,
      borderRadius: 28,
      justifyContent: "center",
      alignItems: "center",
    },
    avatarTexto: {
      color: "#fff",
      fontSize: 22,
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
    nome: {
      fontSize: 16,
      fontWeight: "600",
    },
    infoLigacao: {
      flexDirection: "row",
      alignItems: "center",
      gap: 5,
      marginTop: 4,
    },
    subtitulo: {
      fontSize: 13,
    },
    botaoFlutuante: {
      position: "absolute",
      bottom: 22,
      right: 20,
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