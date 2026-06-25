import { Ionicons } from "@expo/vector-icons";
import React, { useMemo, useRef, useState } from "react";
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OverflowMenu, useAppTheme } from "./_layout";

const status = [
  { id: "1", nome: "Juca", tempo: "Há 15 minutos" },
  { id: "2", nome: "Davi", tempo: "Há 1 hora" },
  { id: "3", nome: "Júlia imunda", tempo: "Hoje, 09:30" },
];

const canais = [
  { id: "1", nome: "WatsApp", seguidores: "233 M seguidores" },
  { id: "2", nome: "Netflix Brasil", seguidores: "10,1 M seguidores" },
  { id: "3", nome: "g1", seguidores: "6,4 M seguidores" },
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

export default function Atualizacoes() {
  const { colors } = useAppTheme();
  const [menuVisible, setMenuVisible] = useState(false);
  const styles = useMemo(() => createStyles(colors), [colors]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.titulo, { color: colors.text }]}>Atualizações</Text>

          <View style={styles.headerIcons}>
            <Pressable style={styles.iconButton}>
              <Ionicons name="search" size={23} color={colors.icon} />
            </Pressable>

            <Pressable style={styles.iconButton} onPress={() => setMenuVisible(true)}>
              <Ionicons name="ellipsis-vertical" size={23} color={colors.icon} />
            </Pressable>
          </View>
        </View>

        <Text style={[styles.secaoTitulo, { color: colors.text }]}>Status</Text>

        <PressScale>
          <View style={styles.statusItem}>
            <View style={[styles.meuStatus, { backgroundColor: colors.green }]}>
              <Text style={styles.avatarTexto}>V</Text>
              <View style={[styles.botaoMais, { backgroundColor: colors.green }]}>
                <Ionicons name="add" size={14} color="white" />
              </View>
            </View>

            <View style={styles.info}>
              <Text style={[styles.nome, { color: colors.text }]}>Meu status</Text>
              <Text style={[styles.subtitulo, { color: colors.subtext }]}>
                Toque para adicionar uma atualização
              </Text>
            </View>
          </View>
        </PressScale>

        <Text style={[styles.recentes, { color: colors.subtext }]}>Atualizações recentes</Text>

        {status.map((item) => (
          <PressScale key={item.id}>
            <View style={styles.statusItem}>
              <View style={[styles.statusAvatar, { backgroundColor: colors.green }]}>
                <Text style={styles.avatarTexto}>{item.nome.charAt(0).toUpperCase()}</Text>
              </View>

              <View style={styles.info}>
                <Text style={[styles.nome, { color: colors.text }]}>{item.nome}</Text>
                <Text style={[styles.subtitulo, { color: colors.subtext }]}>{item.tempo}</Text>
              </View>
            </View>
          </PressScale>
        ))}

        <Text style={[styles.secaoTitulo, { color: colors.text, marginTop: 8 }]}>Canais</Text>
        <Text style={[styles.descricao, { color: colors.subtext }]}>
          Encontre canais para acompanhar assuntos que você gosta.
        </Text>

        {canais.map((canal) => (
          <PressScale key={canal.id}>
            <View style={styles.canal}>
              <View style={[styles.canalAvatar, { backgroundColor: colors.surfaceAlt }]}>
                <Text style={[styles.avatarTexto, { color: colors.text }]}>{canal.nome.charAt(0)}</Text>
              </View>

              <View style={styles.info}>
                <View style={styles.nomeCanal}>
                  <Text style={[styles.nome, { color: colors.text }]}>{canal.nome}</Text>
                  <Ionicons name="checkmark-circle" size={18} color="#53BDEB" />
                </View>
                <Text style={[styles.subtitulo, { color: colors.subtext }]}>{canal.seguidores}</Text>
              </View>

              <View style={[styles.botaoSeguir, { backgroundColor: colors.greenSoft }]}>
                <Text style={[styles.textoSeguir, { color: colors.chipText }]}>Seguir</Text>
              </View>
            </View>
          </PressScale>
        ))}
      </ScrollView>

      <Pressable style={[styles.botaoFlutuante, { backgroundColor: colors.green }]}>
        <Ionicons name="camera" size={24} color="white" />
      </Pressable>

      <OverflowMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />
    </SafeAreaView>
  );
}

function createStyles(colors: ReturnType<typeof useAppTheme>["colors"]) {
  return StyleSheet.create({
    container: { flex: 1 },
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
      marginBottom: 10,
      marginTop: 8,
    },
    recentes: {
      fontSize: 14,
      marginHorizontal: 16,
      marginBottom: 8,
      marginTop: 2,
      fontWeight: "500",
    },
    statusItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 10,
    },
    statusAvatar: {
      width: 58,
      height: 58,
      borderRadius: 29,
      justifyContent: "center",
      alignItems: "center",
    },
    meuStatus: {
      width: 58,
      height: 58,
      borderRadius: 29,
      justifyContent: "center",
      alignItems: "center",
      position: "relative",
    },
    botaoMais: {
      position: "absolute",
      bottom: -2,
      right: -2,
      width: 22,
      height: 22,
      borderRadius: 11,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 2,
      borderColor: colors.background,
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
    subtitulo: {
      marginTop: 3,
      fontSize: 13,
    },
    descricao: {
      marginHorizontal: 16,
      marginBottom: 12,
      fontSize: 14,
      lineHeight: 20,
    },
    canal: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 12,
    },
    canalAvatar: {
      width: 55,
      height: 55,
      borderRadius: 28,
      justifyContent: "center",
      alignItems: "center",
    },
    botaoSeguir: {
      minWidth: 90,
      paddingVertical: 8,
      paddingHorizontal: 18,
      borderRadius: 20,
      alignItems: "center",
    },
    textoSeguir: {
      fontWeight: "700",
      fontSize: 13,
    },
    nomeCanal: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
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